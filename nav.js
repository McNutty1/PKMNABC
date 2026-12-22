/**
 * ZENTRALE NAVIGATION & APP-VERZEICHNIS (nav.js)
 *
 * Wenn du später ein neues Spiel oder Tool hinzufügst, trage es einfach hier
 * in POKEMON_APPS ein. Sowohl die Startseite (index.html) als auch die
 * Header-Navigation auf allen Unterseiten aktualisieren sich dann automatisch!
 */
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
        title: 'Anfangsbuchstaben',
        shortTitle: 'Anfangsbuchstaben',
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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

/**
 * SUPABASE-KONFIGURATION (hier deine Werte aus Project Settings -> API eintragen)
 * Ohne Supabase-SDK oder mit Platzhalter-Werten läuft nav.js automatisch im localStorage-Modus.
 */
const SUPABASE_CONFIG = {
    url: 'https://mquakbqbtwmyinztqnxh.supabase.co',
    anonKey: 'sb_publishable_31j8pIxNB7IZ_cbJGIoIPw_uswfECwR'
};

/**
 * Zentrale Daten- & Profil-Verwaltung (Supabase + Offline-First localStorage)
 */
window.PokemonPoolStore = {
    DEFAULT_PROFILE_ID: 'b9e30003-b00f-46dc-87e8-61dc88b7ecb0',
    DEFAULT_PROFILE_NAME: 'Toni',
    STORAGE_KEY: 'poke_pool_mode',
    PROFILE_ID_KEY: 'poke_active_profile_id_v1',
    PROFILES_CACHE_KEY: 'poke_profiles_cache_v1',
    CAUGHT_CACHE_PREFIX: 'poke_caught_cache_v1_',
    LEGACY_CAUGHT_KEY: 'poke_preschool_caught_v1',
    SYNC_QUEUE_KEY: 'poke_sync_queue_v1',

    profiles: [],
    activeProfile: null,
    caughtById: {},
    _supabase: null,
    _initialized: false,
    _readyResolvers: [],
    _profileReady: false,

    _readJson(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (_) {
            return fallback;
        }
    },

    _writeJson(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (_) {
            // Ignorieren, falls Speicher blockiert/voll
        }
    },

    _initSupabase() {
        if (this._supabase) return this._supabase;
        if (
            window.supabase &&
            typeof window.supabase.createClient === 'function' &&
            SUPABASE_CONFIG.url.startsWith('https://') &&
            !SUPABASE_CONFIG.url.includes('DEIN-PROJEKT-REF') &&
            !SUPABASE_CONFIG.anonKey.includes('DEIN_PUBLISHABLE')
        ) {
            this._supabase = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey, {
                auth: { persistSession: false, autoRefreshToken: false }
            });
        }
        return this._supabase;
    },

    _enqueueSync(action) {
        const queue = this._readJson(this.SYNC_QUEUE_KEY, []);
        queue.push({ ...action, queuedAt: new Date().toISOString() });
        this._writeJson(this.SYNC_QUEUE_KEY, queue);
    },

    _loadLocalCaught(profileId) {
        return this._readJson(this.CAUGHT_CACHE_PREFIX + profileId, {});
    },

    _loadLegacyCaught() {
        const legacy = this._readJson(this.LEGACY_CAUGHT_KEY, null);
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
        this._writeJson(this.LEGACY_CAUGHT_KEY, ids);
    },

    _pickPreferredProfile(profiles, savedId) {
        if (!Array.isArray(profiles) || profiles.length === 0) return null;

        if (savedId) {
            const bySaved = profiles.find(p => p.id === savedId);
            if (bySaved) return bySaved;
        }

        if (this.DEFAULT_PROFILE_ID) {
            const byDefaultId = profiles.find(p => p.id === this.DEFAULT_PROFILE_ID);
            if (byDefaultId) return byDefaultId;
        }

        if (this.DEFAULT_PROFILE_NAME) {
            const target = this.DEFAULT_PROFILE_NAME.trim().toLowerCase();
            const byName = profiles.find(
                p => String(p.display_name || '').trim().toLowerCase() === target
            );
            if (byName) return byName;
        }

        return profiles[0];
    },

    async initProfiles() {
        if (this._initialized) return this;
        this._initialized = true;

        this._initSupabase();

        this.profiles = this._readJson(this.PROFILES_CACHE_KEY, []);
        const savedId = localStorage.getItem(this.PROFILE_ID_KEY);
        const preferred = this._pickPreferredProfile(this.profiles, savedId);
        if (preferred) {
            this.activeProfile = preferred;
            this.caughtById = this._loadLocalCaught(this.activeProfile.id);
        } else {
            this.caughtById = this._loadLegacyCaught();
        }

        this.renderProfileDropdown();

        if (navigator.onLine && this._supabase) {
            await this.flushQueue();
            await this.refreshProfiles();
        }

        window.addEventListener('online', () => {
            this.flushQueue().then(() => this.refreshProfiles());
        });

        // ERGÄNZUNG: Nur noch ein Ready-Event über _markProfileReady auslösen
        this._markProfileReady({
            profile: this.activeProfile,
            profiles: this.profiles,
            caughtById: this.caughtById
        });

        return this;
    },

    async refreshProfiles() {
        if (!this._supabase) return this.profiles;

        const { data, error } = await this._supabase
            .from('child_profiles')
            .select('id, display_name, pool_mode, favorites_by_id, updated_at')
            .order('display_name', { ascending: true });

        if (error || !Array.isArray(data)) {
            console.warn('[nav.js] Profile konnten nicht geladen werden:', error?.message);
            return this.profiles;
        }

        this.profiles = data;
        this._writeJson(this.PROFILES_CACHE_KEY, data);

        const savedId = localStorage.getItem(this.PROFILE_ID_KEY);
        const nextProfile = this._pickPreferredProfile(data, savedId);
        if (nextProfile) {
            await this.setActiveProfile(nextProfile.id, { silentIfSame: true });
        } else {
            this.activeProfile = null;
            this.renderProfileDropdown();
        }

        return this.profiles;
    },

    async setActiveProfile(profileId, opts = {}) {
        const target = this.profiles.find(p => p.id === profileId);
        if (!target) return null;

        const isSame = this.activeProfile && this.activeProfile.id === target.id;
        const prevMode = this.getMode();

        this.activeProfile = target;
        localStorage.setItem(this.PROFILE_ID_KEY, target.id);

        const nextMode = target.pool_mode === 'all' ? 'all' : 'top250';
        localStorage.setItem(this.STORAGE_KEY, nextMode);

        this.caughtById = this._loadLocalCaught(target.id);
        if (navigator.onLine && this._supabase) {
            await this.refreshCaught(target.id);
        }

        this.renderProfileDropdown();

        if (prevMode !== nextMode) {
            window.dispatchEvent(new CustomEvent('pokemonPoolChanged', { detail: { mode: nextMode } }));
        }

        if (!isSame || !opts.silentIfSame) {
            window.dispatchEvent(new CustomEvent('pokemonProfileChanged', {
                detail: {
                    profile: this.activeProfile,
                    poolMode: nextMode,
                    favoritesById: this.getFavoritesById(),
                    caughtById: this.caughtById
                }
            }));
        }

        return this.activeProfile;
    },

    async refreshCaught(profileId = this.activeProfile?.id) {
        if (!profileId || !this._supabase) return this.caughtById;

        const { data, error } = await this._supabase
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
                mode: row.mode || 'mixed'
            };
        }

        this.caughtById = map;
        this._writeJson(this.CAUGHT_CACHE_PREFIX + profileId, map);
        this._syncLegacyCaughtFromMap(map);

        return map;
    },

    async recordCaught(pokemonId, mode = 'mixed') {
        const id = Number(pokemonId);
        if (!Number.isFinite(id) || id <= 0) return;

        const nowIso = new Date().toISOString();
        const prev = this.caughtById[id];
        this.caughtById[id] = {
            caughtAt: nowIso,
            count: prev ? (prev.count || 1) + 1 : 1,
            mode: mode || prev?.mode || 'mixed'
        };

        const profileId = this.activeProfile?.id;
        if (profileId) {
            this._writeJson(this.CAUGHT_CACHE_PREFIX + profileId, this.caughtById);
        }
        this._syncLegacyCaughtFromMap(this.caughtById);

        window.dispatchEvent(new CustomEvent('pokemonCaughtUpdated', {
            detail: { pokemonId: id, entry: this.caughtById[id], caughtById: this.caughtById }
        }));

        if (!profileId || !this._supabase) return;

        const payload = { type: 'record_caught', profileId, pokemonId: id, mode };
        if (!navigator.onLine) {
            this._enqueueSync(payload);
            return;
        }

        const { error } = await this._supabase.rpc('record_caught_pokemon', {
            p_profile_id: profileId,
            p_pokemon_id: id,
            p_mode: mode
        });

        if (error) {
            console.warn('[nav.js] Fang-Sync in Queue:', error.message);
            this._enqueueSync(payload);
        }
    },

    getFavoritesById() {
        return this.activeProfile?.favorites_by_id || {};
    },

    async setFavorite(pokemonId, isFavorite) {
        if (!this.activeProfile) return;
        const favs = { ...this.getFavoritesById() };
        favs[String(pokemonId)] = Boolean(isFavorite);
        this.activeProfile.favorites_by_id = favs;
        this._writeJson(this.PROFILES_CACHE_KEY, this.profiles);

        window.dispatchEvent(new CustomEvent('pokemonFavoritesChanged', {
            detail: { pokemonId: Number(pokemonId), isFavorite: Boolean(isFavorite), favoritesById: favs }
        }));

        await this._syncPrefs(this.activeProfile.id, this.getMode(), favs);
    },

    async _syncPrefs(profileId, poolMode, favoritesById) {
        if (!this._supabase || !profileId) return;
        const payload = { type: 'update_prefs', profileId, poolMode, favoritesById };
        if (!navigator.onLine) {
            this._enqueueSync(payload);
            return;
        }

        const { error } = await this._supabase.rpc('update_child_profile_prefs', {
            p_profile_id: profileId,
            p_pool_mode: poolMode,
            p_favorites: favoritesById
        });

        if (error) {
            console.warn('[nav.js] Präferenzen-Sync in Queue:', error.message);
            this._enqueueSync(payload);
        }
    },

    async flushQueue() {
        if (!this._supabase || !navigator.onLine) return;
        const queue = this._readJson(this.SYNC_QUEUE_KEY, []);
        if (!queue.length) return;

        const remaining = [];
        for (const item of queue) {
            let error = null;
            if (item.type === 'record_caught') {
                const res = await this._supabase.rpc('record_caught_pokemon', {
                    p_profile_id: item.profileId,
                    p_pokemon_id: item.pokemonId,
                    p_mode: item.mode || 'mixed'
                });
                error = res.error;
            } else if (item.type === 'update_prefs') {
                const res = await this._supabase.rpc('update_child_profile_prefs', {
                    p_profile_id: item.profileId,
                    p_pool_mode: item.poolMode,
                    p_favorites: item.favoritesById || {}
                });
                error = res.error;
            }
            if (error) remaining.push(item);
        }
        this._writeJson(this.SYNC_QUEUE_KEY, remaining);
    },

    renderProfileDropdown() {
        const select = document.getElementById('profile-select');
        if (!select) return;

        const currentId = this.activeProfile?.id || '';
        select.innerHTML = '';

        if (this.profiles.length === 0) {
            const opt = document.createElement('option');
            opt.value = '';
            opt.textContent = 'Kein Profil';
            opt.className = 'bg-slate-900 text-slate-100';
            select.appendChild(opt);
            return;
        }

        for (const p of this.profiles) {
            const opt = document.createElement('option');
            opt.value = p.id;
            opt.textContent = p.display_name;
            opt.className = 'bg-slate-900 text-slate-100';
            if (p.id === currentId) opt.selected = true;
            select.appendChild(opt);
        }
    },

    getMode() {
        if (this.activeProfile && (this.activeProfile.pool_mode === 'all' || this.activeProfile.pool_mode === 'top250')) {
            return this.activeProfile.pool_mode;
        }
        const saved = localStorage.getItem(this.STORAGE_KEY);
        return saved === 'all' ? 'all' : 'top250';
    },

    setMode(mode) {
        const normalized = mode === 'all' ? 'all' : 'top250';
        localStorage.setItem(this.STORAGE_KEY, normalized);

        if (this.activeProfile) {
            this.activeProfile.pool_mode = normalized;
            this._writeJson(this.PROFILES_CACHE_KEY, this.profiles);
            this._syncPrefs(this.activeProfile.id, normalized, this.getFavoritesById());
        }

        window.dispatchEvent(new CustomEvent('pokemonPoolChanged', { detail: { mode: normalized } }));
    },

    _extractDataset() {
        const candidates = [
            window.POKEMON_DATA,
            window.POKEMON_CURATED_200,
            window.pokemonData,
            window.POKEMON_LIST
        ];
        for (const list of candidates) {
            if (Array.isArray(list) && list.length > 0) {
                return list;
            }
        }
        return [];
    },

    async ensureDataLoaded() {
        const existing = this._extractDataset();
        if (existing.length > 0) {
            return existing;
        }
        return new Promise((resolve) => {
            const tryPaths = ['data/pokemon_data.js', 'pokemon_data.js'];
            let idx = 0;

            const loadNext = () => {
                const found = this._extractDataset();
                if (found.length > 0) {
                    return resolve(found);
                }
                if (idx >= tryPaths.length) {
                    return resolve([]);
                }
                const script = document.createElement('script');
                script.src = tryPaths[idx++];
                script.onload = () => {
                    const loaded = this._extractDataset();
                    if (loaded.length > 0) {
                        resolve(loaded);
                    } else {
                        loadNext();
                    }
                };
                script.onerror = loadNext;
                document.head.appendChild(script);
            };

            loadNext();
        });
    },

    async getPokemonList() {
        const mode = this.getMode();
        const rawList = await this.ensureDataLoaded();
        const favs = this.getFavoritesById();

        const normalized = rawList.map(p => {
            const key = String(p.id);
            const isTop = key in favs ? Boolean(favs[key]) : Boolean(p.top250);
            return {
                id: p.id,
                de: p.de || p.en || '',
                en: p.en || p.de || '',
                sound: p.sound || '',
                preevolutionId: p.preevolutionId ?? null, // ERGÄNZUNG
                top250: isTop,
                popularityRank: typeof p.popularityRank === 'number' ? p.popularityRank : null
            };
        });

        if (mode === 'top250') {
            return normalized.filter(p => p.top250 === true);
        }

        return normalized;
    },

    _markProfileReady(detail) {
        if (this._profileReady) return;
        this._profileReady = true;
        window.dispatchEvent(new CustomEvent('pokemonProfileReady', { detail }));
        this._readyResolvers.forEach((fn) => fn(detail));
        this._readyResolvers = [];
    },

    whenProfileReady(timeoutMs = 1500) {
        if (this._profileReady) return Promise.resolve(this.activeProfile);
        return new Promise((resolve) => {
            const done = () => {
                clearTimeout(timer);
                resolve(this.activeProfile);
            };
            this._readyResolvers.push(done);
            const timer = setTimeout(done, timeoutMs);
        });
    }
};

window.PokemonPoolStore.ensureDataLoaded();

(function initSharedPokemonHeader() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const isHomePage = currentPath === '' || currentPath === 'index.html';

    function closeGamesMenu() {
        const dropdown = document.getElementById('poke-games-dropdown');
        const toggleBtn = document.getElementById('poke-games-toggle');
        if (dropdown) dropdown.classList.add('hidden');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }

    function injectGlobalTopBar() {
        if (isHomePage) {
            window.PokemonPoolStore.initProfiles();
            return;
        }
        if (document.getElementById('poke-global-nav')) return;

        const nav = document.createElement('nav');
        nav.id = 'poke-global-nav';
        nav.setAttribute('aria-label', 'Hauptnavigation');
        nav.className = 'bg-slate-900 text-white border-b border-slate-800 text-xs sm:text-sm relative z-40';

        const appLinksHtml = POKEMON_APPS.map(app => {
            const isActive = currentPath === app.href;
            const activeClasses = isActive
                ? 'bg-blue-600 text-white font-bold'
                : 'text-slate-200 hover:text-white hover:bg-slate-800 font-medium';
            return `
                <a href="${app.href}" class="px-3 py-2 rounded-xl transition flex items-center gap-2.5 ${activeClasses}">
                    <span class="w-6 h-6 rounded-lg bg-gradient-to-br ${app.gradient} flex items-center justify-center text-xs shrink-0 shadow-xs">${app.badge}</span>
                    <div class="min-w-0">
                        <div class="truncate leading-tight">${app.shortTitle}</div>
                    </div>
                </a>
            `;
        }).join('');

        const currentPoolMode = window.PokemonPoolStore.getMode();
        const isTop250 = currentPoolMode === 'top250';

        nav.innerHTML = `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                    <a href="index.html" class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-bold text-amber-400 hover:text-amber-300 hover:bg-slate-800 transition whitespace-nowrap shrink-0">
                        <span class="w-6 h-6 rounded-md bg-amber-400 text-slate-900 font-extrabold text-xs flex items-center justify-center shadow-xs">🏠</span>
                        <span>Startseite</span>
                    </a>

                    <div class="relative">
                        <button id="poke-games-toggle" type="button" aria-expanded="false" aria-controls="poke-games-dropdown" class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold border border-slate-700 transition cursor-pointer whitespace-nowrap">
                            <span class="text-sm leading-none">☰</span>
                            <span>Alle Spiele</span>
                        </button>

                        <div id="poke-games-dropdown" class="hidden absolute left-0 mt-2 w-72 max-w-[90vw] rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-2 z-50">
                            <div class="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                Alle Lernspiele & Tools
                            </div>
                            <div class="space-y-1 max-h-[70vh] overflow-y-auto">
                                ${appLinksHtml}
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                    <div class="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-800 border border-slate-700">
                        <span class="text-xs leading-none" aria-hidden="true">👤</span>
                        <select
                            id="profile-select"
                            aria-label="Profil..."
                            class="bg-slate-800 text-slate-100 text-xs font-semibold focus:outline-none cursor-pointer pr-1 rounded"
                        >
                            <option value="" class="bg-slate-900 text-slate-100">Profil...</option>
                        </select>
                    </div>

                    <button id="global-pool-toggle" type="button" data-mode="${isTop250 ? 'top250' : 'all'}" class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer whitespace-nowrap ${isTop250
                        ? 'bg-amber-400/15 text-amber-300 border-amber-400/40 hover:bg-amber-400/25'
                        : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'}">
                        <span>${isTop250 ? '⭐' : '🌐'}</span>
                    </button>
                </div>
            </div>
        `;

        document.body.insertBefore(nav, document.body.firstChild);

        const toggleBtn = document.getElementById('poke-games-toggle');
        const dropdown = document.getElementById('poke-games-dropdown');
        if (toggleBtn && dropdown) {
            toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isHidden = dropdown.classList.contains('hidden');
                if (isHidden) {
                    dropdown.classList.remove('hidden');
                    toggleBtn.setAttribute('aria-expanded', 'true');
                } else {
                    closeGamesMenu();
                }
            });

            document.addEventListener('click', (e) => {
                if (!nav.contains(e.target)) closeGamesMenu();
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeGamesMenu();
            });
        }

        const profileSelect = document.getElementById('profile-select');
        if (profileSelect) {
            profileSelect.addEventListener('change', (e) => {
                window.PokemonPoolStore.setActiveProfile(e.target.value);
            });
        }

        const poolToggle = document.getElementById('global-pool-toggle');
        if (poolToggle) {
            poolToggle.addEventListener('click', () => {
                const nextMode = window.PokemonPoolStore.getMode() === 'top250' ? 'all' : 'top250';
                window.PokemonPoolStore.setMode(nextMode);
            });
        }

        window.addEventListener('pokemonPoolChanged', (e) => {
            if (!poolToggle) return;
            const activeMode = e.detail && e.detail.mode === 'all' ? 'all' : 'top250';
            const topActive = activeMode === 'top250';
            poolToggle.dataset.mode = activeMode;
            poolToggle.textContent = topActive ? '⭐' : '🌐';
            poolToggle.className = `flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer whitespace-nowrap ${topActive
                ? 'bg-amber-400/15 text-amber-300 border-amber-400/40 hover:bg-amber-400/25'
                : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'}`;
        });

        window.PokemonPoolStore.initProfiles();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectGlobalTopBar);
    } else {
        injectGlobalTopBar();
    }
})();
