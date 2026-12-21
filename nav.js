/**
 * nav.js – Zentrale Profil-, Pool-, Favoriten- & Fang-Verwaltung (Supabase + Offline-First)
 *
 * Voraussetzungen in der HTML-Seite (optional, falls per <script> geladen):
 * <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
 * <script src="nav.js"></script>
 *
 * Wenn kein Supabase-SDK geladen ist, arbeitet die Datei automatisch im reinen localStorage-Modus.
 */

(function (global) {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. KONFIGURATION (hier deine Werte aus Supabase → Project Settings → API)
  // ---------------------------------------------------------------------------
  const SUPABASE_URL = 'https://mquakbqbtwmyinztqnxh.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_31j8pIxNB7IZ_cbJGIoIPw_uswfECwR';

  const STORAGE_KEYS = {
    activeProfileId: 'poke_active_profile_id_v1',
    profilesCache: 'poke_profiles_cache_v1',
    caughtCachePrefix: 'poke_caught_cache_v1_',
    legacyCaught: 'poke_preschool_caught_v1',
    poolMode: 'poke_pool_mode',
    offlineQueue: 'poke_sync_queue_v1',
  };

  // ---------------------------------------------------------------------------
  // 2. SUPABASE-CLIENT INITIALISIEREN (graceful fallback)
  // ---------------------------------------------------------------------------
  let supabaseClient = null;
  function initSupabase() {
    if (
      global.supabase &&
      typeof global.supabase.createClient === 'function' &&
      SUPABASE_URL.startsWith('https://') &&
      !SUPABASE_URL.includes('DEIN-PROJEKT-REF') &&
      !SUPABASE_ANON_KEY.includes('DEIN_PUBLISHABLE')
    ) {
      supabaseClient = global.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
    }
    return supabaseClient;
  }

  // ---------------------------------------------------------------------------
  // 3. HELFER FÜR LOCALSTORAGE & OFFLINE-QUEUE
  // ---------------------------------------------------------------------------
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignorieren, falls Speicher voll/blockiert
    }
  }

  function enqueueSync(action) {
    const queue = readJson(STORAGE_KEYS.offlineQueue, []);
    queue.push({ ...action, queuedAt: new Date().toISOString() });
    writeJson(STORAGE_KEYS.offlineQueue, queue);
  }

  function emit(eventName, detail) {
    try {
      global.dispatchEvent(new CustomEvent(eventName, { detail }));
    } catch (_) {
      // Fallback für sehr alte Browser
    }
  }

  // ---------------------------------------------------------------------------
  // 4. POKEMON POOL & PROFIL STORE
  // ---------------------------------------------------------------------------
  const PokemonPoolStore = {
    profiles: [],
    activeProfile: null,
    caughtById: {}, // { [pokemonId]: { caughtAt, count, mode } }
    _initialized: false,

    // --- Initialisierung ---
    async init() {
      if (this._initialized) return this;
      this._initialized = true;

      initSupabase();

      // 1. Sofort aus lokalem Cache laden, damit die UI nicht flackert
      this.profiles = readJson(STORAGE_KEYS.profilesCache, []);
      const savedId = localStorage.getItem(STORAGE_KEYS.activeProfileId);
      if (savedId && this.profiles.length > 0) {
        this.activeProfile = this.profiles.find((p) => p.id === savedId) || this.profiles[0];
        this.caughtById = this._loadLocalCaught(this.activeProfile.id);
      } else {
        // Fallback für bestehende Single-User-Installationen
        this.caughtById = this._loadLegacyCaught();
      }

      // 2. Online-Sync versuchen
      if (navigator.onLine && supabaseClient) {
        await this.flushQueue();
        await this.refreshProfiles();
      }

      // 3. Online-Listener zum Nachsynchronisieren
      global.addEventListener('online', () => {
        this.flushQueue().then(() => this.refreshProfiles());
      });

      this._bindDropdownIfPresent();
      emit('pokemonProfileReady', {
        profile: this.activeProfile,
        profiles: this.profiles,
        caughtById: this.caughtById,
      });

      return this;
    },

    // --- Profile laden ---
    async refreshProfiles() {
      if (!supabaseClient) return this.profiles;

      const { data, error } = await supabaseClient
        .from('child_profiles')
        .select('id, display_name, pool_mode, favorites_by_id, updated_at')
        .order('display_name', { ascending: true });

      if (error || !Array.isArray(data)) {
        console.warn('[nav.js] Profile konnten nicht geladen werden:', error?.message);
        return this.profiles;
      }

      this.profiles = data;
      writeJson(STORAGE_KEYS.profilesCache, data);

      const savedId = localStorage.getItem(STORAGE_KEYS.activeProfileId);
      const nextProfile = data.find((p) => p.id === savedId) || data[0] || null;

      if (nextProfile) {
        await this.setActiveProfile(nextProfile.id, { silentIfSame: true });
      } else {
        this.activeProfile = null;
        this._renderDropdown();
      }

      return this.profiles;
    },

    // --- Aktives Profil wechseln ---
    async setActiveProfile(profileId, opts = {}) {
      const target = this.profiles.find((p) => p.id === profileId);
      if (!target) return null;

      const isSame = this.activeProfile && this.activeProfile.id === target.id;
      this.activeProfile = target;
      localStorage.setItem(STORAGE_KEYS.activeProfileId, target.id);

      // pool_mode für bestehenden Code synchron halten
      localStorage.setItem(STORAGE_KEYS.poolMode, target.pool_mode || 'top250');

      // Zuerst lokalen Cache laden
      this.caughtById = this._loadLocalCaught(target.id);

      // Dann frischen Stand aus Supabase holen
      if (navigator.onLine && supabaseClient) {
        await this.refreshCaught(target.id);
      }

      this._renderDropdown();

      if (!isSame || !opts.silentIfSame) {
        emit('pokemonProfileChanged', {
          profile: this.activeProfile,
          poolMode: this.getPoolMode(),
          favoritesById: this.getFavoritesById(),
          caughtById: this.caughtById,
        });
      }

      return this.activeProfile;
    },

    // --- Fänge eines Profils laden ---
    async refreshCaught(profileId = this.activeProfile?.id) {
      if (!profileId || !supabaseClient) return this.caughtById;

      const { data, error } = await supabaseClient
        .from('caught_pokemon')
        .select('pokemon_id, caught_at, count, mode')
        .eq('child_profile_id', profileId);

      if (error || !Array.isArray(data)) {
        console.warn('[nav.js] Fänge konnten nicht geladen werden:', error?.message);
        return this.caughtById;
      }

      const map = {};
      for (const row of data) {
        map[row.pokemon_id] = {
          caughtAt: row.caught_at,
          count: row.count || 1,
          mode: row.mode || 'mixed',
        };
      }

      this.caughtById = map;
      writeJson(STORAGE_KEYS.caughtCachePrefix + profileId, map);
      this._syncLegacyCaughtFromMap(map);

      return map;
    },

    // --- Fang speichern (lokal sofort + RPC in Supabase / Offline-Queue) ---
    async recordCaught(pokemonId, mode = 'mixed') {
      const id = Number(pokemonId);
      if (!Number.isFinite(id) || id <= 0) return;

      const nowIso = new Date().toISOString();
      const prev = this.caughtById[id];
      this.caughtById[id] = {
        caughtAt: nowIso,
        count: prev ? (prev.count || 1) + 1 : 1,
        mode: mode || prev?.mode || 'mixed',
      };

      const profileId = this.activeProfile?.id;
      if (profileId) {
        writeJson(STORAGE_KEYS.caughtCachePrefix + profileId, this.caughtById);
      }
      this._syncLegacyCaughtFromMap(this.caughtById);

      emit('pokemonCaughtUpdated', {
        pokemonId: id,
        entry: this.caughtById[id],
        caughtById: this.caughtById,
      });

      if (!profileId || !supabaseClient) return;

      const payload = { type: 'record_caught', profileId, pokemonId: id, mode };
      if (!navigator.onLine) {
        enqueueSync(payload);
        return;
      }

      const { error } = await supabaseClient.rpc('record_caught_pokemon', {
        p_profile_id: profileId,
        p_pokemon_id: id,
        p_mode: mode,
      });

      if (error) {
        console.warn('[nav.js] Fang konnte nicht sofort gesynct werden, kommt in Queue:', error.message);
        enqueueSync(payload);
      }
    },

    // --- Pool-Modus (top250 / all) ---
    getPoolMode() {
      return (
        this.activeProfile?.pool_mode ||
        localStorage.getItem(STORAGE_KEYS.poolMode) ||
        'top250'
      );
    },

    async setPoolMode(mode) {
      const normalized = mode === 'all' ? 'all' : 'top250';
      localStorage.setItem(STORAGE_KEYS.poolMode, normalized);

      if (this.activeProfile) {
        this.activeProfile.pool_mode = normalized;
        writeJson(STORAGE_KEYS.profilesCache, this.profiles);
        await this._syncPrefs(this.activeProfile.id, normalized, this.getFavoritesById());
      }

      emit('pokemonPoolChanged', { mode: normalized });
    },

    // --- Favoriten-Overrides ---
    getFavoritesById() {
      return this.activeProfile?.favorites_by_id || {};
    },

    async setFavorite(pokemonId, isFavorite) {
      if (!this.activeProfile) return;
      const favs = { ...this.getFavoritesById() };
      favs[String(pokemonId)] = Boolean(isFavorite);
      this.activeProfile.favorites_by_id = favs;
      writeJson(STORAGE_KEYS.profilesCache, this.profiles);

      emit('pokemonFavoritesChanged', { pokemonId: Number(pokemonId), isFavorite: Boolean(isFavorite), favoritesById: favs });

      await this._syncPrefs(this.activeProfile.id, this.getPoolMode(), favs);
    },

    async _syncPrefs(profileId, poolMode, favoritesById) {
      if (!supabaseClient || !profileId) return;
      const payload = { type: 'update_prefs', profileId, poolMode, favoritesById };
      if (!navigator.onLine) {
        enqueueSync(payload);
        return;
      }

      // Erwartet optionale RPC update_child_profile_prefs in Supabase
      const { error } = await supabaseClient.rpc('update_child_profile_prefs', {
        p_profile_id: profileId,
        p_pool_mode: poolMode,
        p_favorites: favoritesById,
      });

      if (error) {
        console.warn('[nav.js] Präferenzen-Sync fehlgeschlagen (RPC angelegt?):', error.message);
        enqueueSync(payload);
      }
    },

    // --- Offline-Queue abarbeiten ---
    async flushQueue() {
      if (!supabaseClient || !navigator.onLine) return;
      const queue = readJson(STORAGE_KEYS.offlineQueue, []);
      if (!queue.length) return;

      const remaining = [];
      for (const item of queue) {
        let error = null;
        if (item.type === 'record_caught') {
          const res = await supabaseClient.rpc('record_caught_pokemon', {
            p_profile_id: item.profileId,
            p_pokemon_id: item.pokemonId,
            p_mode: item.mode || 'mixed',
          });
          error = res.error;
        } else if (item.type === 'update_prefs') {
          const res = await supabaseClient.rpc('update_child_profile_prefs', {
            p_profile_id: item.profileId,
            p_pool_mode: item.poolMode,
            p_favorites: item.favoritesById || {},
          });
          error = res.error;
        }
        if (error) remaining.push(item);
      }

      writeJson(STORAGE_KEYS.offlineQueue, remaining);
    },

    // --- Abwärtskompatibilität für POKEMON_DATA-Filter ---
    getFilteredPokemon(allPokemon) {
      if (!Array.isArray(allPokemon)) return [];
      if (this.getPoolMode() === 'all') return allPokemon;

      const favs = this.getFavoritesById();
      return allPokemon.filter((p) => {
        const key = String(p.id);
        if (key in favs) return Boolean(favs[key]);
        return Boolean(p.top250);
      });
    },

    // --- Lokale Fang-Helfer & Legacy-Migration ---
    _loadLocalCaught(profileId) {
      return readJson(STORAGE_KEYS.caughtCachePrefix + profileId, {});
    },

    _loadLegacyCaught() {
      const legacy = readJson(STORAGE_KEYS.legacyCaught, null);
      if (!legacy) return {};
      if (Array.isArray(legacy)) {
        const map = {};
        for (const id of legacy) {
          map[Number(id)] = { caughtAt: null, count: 1, mode: 'mixed' };
        }
        return map;
      }
      return typeof legacy === 'object' ? legacy : {};
    },

    _syncLegacyCaughtFromMap(map) {
      const ids = Object.keys(map).map(Number).filter(Number.isFinite);
      writeJson(STORAGE_KEYS.legacyCaught, ids);
    },

    // --- Optionales Dropdown automatisch binden (<select id="profile-select">) ---
    _bindDropdownIfPresent() {
      const select = document.getElementById('profile-select');
      if (!select) return;
      this._renderDropdown();
      if (!select.dataset.boundByNavJs) {
        select.dataset.boundByNavJs = '1';
        select.addEventListener('change', (e) => {
          this.setActiveProfile(e.target.value);
        });
      }
    },

    _renderDropdown() {
      const select = document.getElementById('profile-select');
      if (!select) return;

      const currentId = this.activeProfile?.id || '';
      select.innerHTML = '';

      if (this.profiles.length === 0) {
        const opt = document.createElement('option');
        opt.value = '';
        opt.textContent = 'Kein Profil';
        select.appendChild(opt);
        return;
      }

      for (const p of this.profiles) {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.display_name;
        if (p.id === currentId) opt.selected = true;
        select.appendChild(opt);
      }
    },
  };

  // Global bereitstellen & automatisch beim DOM-Load starten
  global.PokemonPoolStore = PokemonPoolStore;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      PokemonPoolStore.init();
    });
  } else {
    PokemonPoolStore.init();
  }
})(window);
const POKEMON_APPS = [
    {
        id: 'poster',
        title: 'Alphabet-Poster',
        shortTitle: 'Alphabet',
        description: 'Eigenes Pokémon-Poster oder Memory-Karten erstellen.',
        image: 'images/preview-poster.png',
        href: 'pokemon_alphabet_generator.html',
        category: 'Kreativ-Tool',
        badge: 'Aa',
        gradient: 'from-amber-400 to-orange-500',
        accentText: 'text-amber-700',
        accentBg: 'bg-amber-50 border-amber-200'
    },
    {
        id: 'memory',
        title: 'Pokémon Alphabet Memory',
        shortTitle: 'Memory',
        description: 'Karten umdrehen und passende Paare finden.',
        image: 'images/preview-memory.png',
        href: 'pokemon_memory_game.html',
        category: 'Buchstaben & Laute',
        badge: '🃏',
        gradient: 'from-emerald-500 to-teal-600',
        accentText: 'text-emerald-700',
        accentBg: 'bg-emerald-50 border-emerald-200'
    },
    {
        id: 'letter-hunt',
        title: 'Pokémon Buchstaben-Quiz',
        shortTitle: 'Buchstaben-Quiz',
        description: 'Alle Pokémon zum gezeigten Buchstaben antippen.',
        image: 'images/preview-letter-hunt.png',
        href: 'pokemon_letter_hunt.html',
        category: 'Buchstaben & Laute',
        badge: '🔍',
        gradient: 'from-blue-600 to-indigo-700',
        accentText: 'text-blue-700',
        accentBg: 'bg-blue-50 border-blue-200'
    },
    {
        id: 'pokeball-catch',
        title: 'Pokémon fangen',
        shortTitle: 'Pokémon fangen',
        description: 'Fange das Pokémon mit seinem Anfangsbuchstaben.',
        image: 'images/preview-pokeball-catch.png',
        href: 'pokemon_pokeball_catch.html',
        category: 'Buchstaben',
        badge: '⚪',
        gradient: 'from-rose-500 to-red-600',
        accentText: 'text-rose-700',
        accentBg: 'bg-rose-50 border-rose-200'
    },
    {
        id: 'case-match',
        title: 'Buchstaben verbinden',
        shortTitle: 'Groß & Klein',
        description: 'Finde den passenden kleinen Buchstaben zum großen.',
        image: 'images/preview-case-match.png',
        href: 'pokemon_case_match.html',
        category: 'Buchstaben',
        badge: '🔤',
        gradient: 'from-purple-500 to-pink-600',
        accentText: 'text-purple-700',
        accentBg: 'bg-purple-50 border-purple-200'
    },
    {
        id: 'letter-trace',
        title: 'Buchstaben nachzeichnen',
        shortTitle: 'Nachzeichnen',
        description: 'Fahre den Buchstaben mit dem Finger nach.',
        image: 'images/preview-letter-trace.png',
        href: 'pokemon_letter_trace.html',
        category: 'Buchstaben',
        badge: '✏️',
        gradient: 'from-sky-500 to-blue-600',
        accentText: 'text-sky-700',
        accentBg: 'bg-sky-50 border-sky-200'
    },
    {
        id: 'odd-one-out',
        title: 'Welches passt nicht?',
        shortTitle: 'Kuckucksei',
        description: 'Finde das Pokémon mit dem anderen Buchstaben.',
        image: 'images/preview-odd-one-out.png',
        href: 'pokemon_odd_one_out.html',
        category: 'Buchstaben & Laute',
        badge: '🥚',
        gradient: 'from-amber-500 to-orange-600',
        accentText: 'text-amber-700',
        accentBg: 'bg-amber-50 border-amber-200'
    },{
    id: 'preschool-reading',
    title: 'Buchstaben Arena',
    shortTitle: 'Buchstaben Arena',
    description: 'Anlaute hören, Silben klatschen & erste Buchstaben.',
    image: 'images/preview-preschool.png',
    href: 'pokemon_preschool_reading.html',
    category: 'Vorschule',
    badge: '🐣',
    gradient: 'from-amber-400 to-yellow-500',
    accentText: 'text-amber-800',
    accentBg: 'bg-amber-50 border-amber-200'
},{
    id: 'math-arena',
    title: 'Mathe Arena',
    shortTitle: 'Mathe Arena',
    description: 'Rechnen üben',
    image: 'images/preview-math.png',
    href: 'pokemon_math_arena.html',
    category: 'Mathe',
    badge: '🧮',
    gradient: 'from-rose-500 to-amber-500',
    accentText: 'text-rose-700',
    accentBg: 'bg-rose-50 border-rose-200'
	},{
    id: 'english-arena',
    title: 'English Arena',
    shortTitle: 'English Arena',
    description: 'Englisch lernen',
    image: 'images/preview-english.png',
    href: 'pokemon_english_arena.html',
    category: 'Englisch',
    badge: '🇬🇧',
    gradient: 'from-indigo-500 to-sky-600',
    accentText: 'text-indigo-700',
    accentBg: 'bg-indigo-50 border-indigo-200'
},{
    id: 'geo-arena',
    title: 'Geografie Arena',
    shortTitle: 'Geografie Arena',
    description: 'Kompass, Kontinente, Länder & Flaggen entdecken.',
    image: 'images/preview-geo.png',
    href: 'pokemon_geo_arena.html',
    category: 'Geografie',
    badge: '🌍',
    gradient: 'from-teal-500 to-cyan-600',
    accentText: 'text-teal-700',
    accentBg: 'bg-teal-50 border-teal-200'
},{
    id: 'database-list',
    title: 'Pokémon Liste',
    shortTitle: 'Pokémon Liste',
    description: 'Schaue dir Pokémon und die Entwicklungen an.',
    image: 'images/preview-db.png',
    href: 'pokemon_data_manager.html',
    category: 'Kreativ-Tool',
    badge: '🦖',
    gradient: 'from-red-500 to-rose-600',
    accentText: 'text-red-700',
    accentBg: 'bg-red-50 border-red-200'
}	
];
