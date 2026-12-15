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

        nav.innerHTML = `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 overflow-x-auto">
                <a href="index.html" class="flex items-center gap-2 font-bold text-amber-400 hover:text-amber-300 transition whitespace-nowrap shrink-0">
                    <span class="w-6 h-6 rounded-md bg-amber-400 text-slate-900 font-extrabold text-xs flex items-center justify-center shadow-xs">⌂</span>
                    <span>Startseite</span>
                </a>
                <div class="flex items-center gap-1.5">
                    ${appLinksHtml}
                </div>
            </div>
        `;

        document.body.insertBefore(nav, document.body.firstChild);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectGlobalTopBar);
    } else {
        injectGlobalTopBar();
    }
})();
