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
        category: 'Lernspiel',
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
        category: 'Lernspiel',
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
        category: 'Lernspiel',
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
        category: 'Lernspiel',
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
        category: 'Lernspiel',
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
        category: 'Lernspiel',
        badge: '🥚',
        gradient: 'from-amber-500 to-orange-600',
        accentText: 'text-amber-700',
        accentBg: 'bg-amber-50 border-amber-200'
    }
];

/**
 * Zentrale Daten-Verwaltung (ausschließlich über lokale pokemon_data.js):
 * - "top100": Beliebteste 100 Pokémon (popularityRank <= 100 oder erste 100 mit top250: true)
 * - "top250": Alle bekannten Pokémon (top250 === true)
 * - "all": Alle 1.025 Pokémon aus pokemon_data.js
 */
window.PokemonPoolStore = {
    STORAGE_KEY: 'poke_pool_mode',
    getMode() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved === 'curated') return 'top250'; // Abwärtskompatibilität
        return saved || 'top250';
    },
    setMode(mode) {
        localStorage.setItem(this.STORAGE_KEY, mode);
        window.dispatchEvent(new CustomEvent('pokemonPoolChanged', { detail: { mode } }));
    },
    _extractDataset() {
        // Unterstützt verschiedene mögliche Variablennamen in pokemon_data.js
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

        const normalized = rawList.map(p => ({
            id: p.id,
            de: p.de || p.en || '',
            en: p.en || p.de || '',
            sound: p.sound || '',
            top250: Boolean(p.top250),
            popularityRank: typeof p.popularityRank === 'number' ? p.popularityRank : null
        }));

        if (mode === 'top100') {
            const ranked = normalized
                .filter(p => p.popularityRank !== null && p.popularityRank <= 100)
                .sort((a, b) => a.popularityRank - b.popularityRank);
            if (ranked.length > 0) return ranked;
            return normalized.filter(p => p.top250).slice(0, 100);
        }

        if (mode === 'top250') {
            const known = normalized.filter(p => p.top250 === true);
            if (known.length > 0) {
                return known.sort((a, b) => (a.popularityRank ?? 9999) - (b.popularityRank ?? 9999));
            }
        }

        return normalized;
    }
};

/**
 * Zentrale Daten-Verwaltung (ausschließlich über lokale pokemon_data.js):
 * - "top250": Nur Pokémon mit top250 === true ("Bekannte Pokémon")
 * - "all": Alle Pokémon aus pokemon_data.js
 */
window.PokemonPoolStore = {
    STORAGE_KEY: 'poke_pool_mode',
    getMode() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        return saved === 'all' ? 'all' : 'top250';
    },
    setMode(mode) {
        const normalized = mode === 'all' ? 'all' : 'top250';
        localStorage.setItem(this.STORAGE_KEY, normalized);
        window.dispatchEvent(new CustomEvent('pokemonPoolChanged', { detail: { mode: normalized } }));
    },
    _extractDataset() {
        // Unterstützt verschiedene mögliche Variablennamen in pokemon_data.js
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

        const normalized = rawList.map(p => ({
            id: p.id,
            de: p.de || p.en || '',
            en: p.en || p.de || '',
            sound: p.sound || '',
            top250: Boolean(p.top250),
            popularityRank: typeof p.popularityRank === 'number' ? p.popularityRank : null
        }));

        if (mode === 'top250') {
            return normalized.filter(p => p.top250 === true);
        }

        return normalized;
    }
};

// Lädt pokemon_data.js direkt vorab
window.PokemonPoolStore.ensureDataLoaded();

(function initSharedPokemonHeader() {
    // Ermittelt die aktuell geöffnete Datei (z.B. "pokemon_memory_game_3.html")
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const isHomePage = currentPath === '' || currentPath === 'index.html';

    // Schließt das Hamburger-Menü bei Klick außerhalb oder per Escape
    function closeGamesMenu() {
        const dropdown = document.getElementById('poke-games-dropdown');
        const toggleBtn = document.getElementById('poke-games-toggle');
        if (dropdown) {
            dropdown.classList.add('hidden');
        }
        if (toggleBtn) {
            toggleBtn.setAttribute('aria-expanded', 'false');
        }
    }

    // Erzeugt eine kompakte Navigationsleiste mit Hamburger-Menü für Spiele/Tools und top250-Umschalter
    function injectGlobalTopBar() {
        if (isHomePage) return;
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
                        <div class="text-[11px] text-slate-400 truncate hidden sm:block">${app.category}</div>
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
                            <span>Spiele &amp; Tools</span>
                        </button>

                        <div id="poke-games-dropdown" class="hidden absolute left-0 mt-2 w-72 max-w-[90vw] rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-2 z-50">
                            <div class="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                Alle Lernspiele &amp; Tools
                            </div>
                            <div class="space-y-1 max-h-[70vh] overflow-y-auto">
                                ${appLinksHtml}
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex items-center gap-2 shrink-0">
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
                if (!nav.contains(e.target)) {
                    closeGamesMenu();
                }
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    closeGamesMenu();
                }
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
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectGlobalTopBar);
    } else {
        injectGlobalTopBar();
    }
})();
