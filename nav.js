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
 * Zentrale Daten-Verwaltung: "curated" (Bekannte 200 mit Lautschrift) vs. "all" (Alle 1.025 Pokémon)
 */
window.PokemonPoolStore = {
    STORAGE_KEY: 'poke_pool_mode',
    getMode() {
        return localStorage.getItem(this.STORAGE_KEY) || 'curated'; // Default: Bekannte 200
    },
    setMode(mode) {
        localStorage.setItem(this.STORAGE_KEY, mode);
        window.dispatchEvent(new CustomEvent('pokemonPoolChanged', { detail: { mode } }));
    },
    async ensureCuratedLoaded() {
        if (Array.isArray(window.POKEMON_CURATED_200) && window.POKEMON_CURATED_200.length > 0) {
            return window.POKEMON_CURATED_200;
        }
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'data/pokemon_data.js';
            script.onload = () => resolve(window.POKEMON_CURATED_200 || []);
            script.onerror = () => resolve([]);
            document.head.appendChild(script);
        });
    },
    async getPokemonList() {
        const mode = this.getMode();
        const curated = await this.ensureCuratedLoaded();
        if (mode === 'curated' && curated.length > 0) {
            return curated;
        }
        // "all": Lädt alle 1.025 Pokémon und reichert sie mit den Lauten aus der kuratierten Liste an
        const soundById = new Map(curated.map(p => [p.id, p.sound]));
        try {
            const csvUrl = 'https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/pokemon_species_names.csv';
            const res = await fetch(csvUrl);
            if (!res.ok) throw new Error('CSV Fehler');
            const text = await res.text();
            const lines = text.split(/\r?\n/);
            const map = new Map();
            for (let i = 1; i < lines.length; i++) {
                const line = lines[i];
                if (!line) continue;
                const c1 = line.indexOf(',');
                const c2 = line.indexOf(',', c1 + 1);
                if (c1 === -1 || c2 === -1) continue;
                const id = parseInt(line.slice(0, c1), 10);
                const langId = parseInt(line.slice(c1 + 1, c2), 10);
                if ((langId === 6 || langId === 9) && id >= 1 && id <= 1025) {
                    const rest = line.slice(c2 + 1);
                    const name = rest.startsWith('"')
                        ? rest.slice(1, rest.indexOf('"', 1))
                        : (rest.indexOf(',') === -1 ? rest : rest.slice(0, rest.indexOf(',')));
                    if (!map.has(id)) map.set(id, { id, de: '', en: '', sound: soundById.get(id) || '' });
                    if (langId === 6) map.get(id).de = name;
                    if (langId === 9) map.get(id).en = name;
                }
            }
            return Array.from(map.values()).map(p => ({
                ...p,
                de: p.de || p.en,
                en: p.en || p.de
            }));
        } catch (e) {
            return curated;
        }
    }
};

// Lädt data/pokemon_data.js direkt vorab
window.PokemonPoolStore.ensureCuratedLoaded();

(function initSharedPokemonHeader() {
    // Ermittelt die aktuell geöffnete Datei (z.B. "pokemon_memory_game.html")
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const isHomePage = currentPath === '' || currentPath === 'index.html';

    // Erzeugt eine einheitliche Navigationsleiste ganz oben auf jeder Unterseite
    function injectGlobalTopBar() {
        // Auf der Startseite selbst brauchen wir keine "Zurück zur Startseite"-Leiste
        if (isHomePage) return;

        // Verhindert doppeltes Einfügen
        if (document.getElementById('poke-global-nav')) return;

        const nav = document.createElement('nav');
        nav.id = 'poke-global-nav';
        nav.setAttribute('aria-label', 'Hauptnavigation');
        nav.className = 'bg-slate-900 text-white border-b border-slate-800 text-xs sm:text-sm';

        const appLinksHtml = POKEMON_APPS.map(app => {
            const isActive = currentPath === app.href;
            const activeClasses = isActive
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'text-slate-300 hover:text-white hover:bg-slate-800 font-medium';
            return `
                <a href="${app.href}" class="px-2.5 py-1.5 rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${activeClasses}">
                    <span>${app.badge}</span>
                    <span>${app.shortTitle}</span>
                </a>
            `;
        }).join('');

        const currentPoolMode = window.PokemonPoolStore.getMode();

        nav.innerHTML = `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 overflow-x-auto">
                <a href="index.html" class="flex items-center gap-2 font-bold text-amber-400 hover:text-amber-300 transition whitespace-nowrap shrink-0">
                    <span class="w-6 h-6 rounded-md bg-amber-400 text-slate-900 font-extrabold text-xs flex items-center justify-center shadow-xs">⌂</span>
                    <span>Startseite</span>
                </a>
                <div class="flex items-center gap-1.5">
                    ${appLinksHtml}
                </div>
                <div class="flex items-center gap-1.5 shrink-0 pl-2 border-l border-slate-700">
                    <label for="global-pool-select" class="text-[11px] text-slate-400 hidden md:inline">Pokémon-Pool:</label>
                    <select id="global-pool-select" title="Pokémon-Auswahl für alle Seiten umschalten" class="bg-slate-800 text-amber-300 border border-slate-700 rounded-lg px-2 py-1 text-xs font-semibold cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-400">
                        <option value="curated" ${currentPoolMode === 'curated' ? 'selected' : ''}>⭐ Bekannte 200</option>
                        <option value="all" ${currentPoolMode === 'all' ? 'selected' : ''}>🌐 Alle 1.025</option>
                    </select>
                </div>
            </div>
        `;

        document.body.insertBefore(nav, document.body.firstChild);

        const poolSelect = document.getElementById('global-pool-select');
        if (poolSelect) {
            poolSelect.addEventListener('change', (e) => {
                window.PokemonPoolStore.setMode(e.target.value);
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectGlobalTopBar);
    } else {
        injectGlobalTopBar();
    }
})();
