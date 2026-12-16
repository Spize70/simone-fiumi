(() => {
    if (typeof portfolioCopy === 'undefined') return;

    const root = document.documentElement;
    const valid = value => value === 'it' || value === 'en';
    const requested = new URL(location.href).searchParams.get('lang');
    const filePreview = location.protocol === 'file:';

    function preferredLanguage() {
        // A URL choice is only needed for file previews or unavailable storage.
        if (valid(requested)) return requested;
        try {
            const saved = localStorage.getItem('lang');
            if (valid(saved)) return saved;
        } catch { /* Storage can be disabled. */ }
        const locale = navigator.languages?.[0] || navigator.language;
        return locale?.toLowerCase().startsWith('it') ? 'it' : 'en';
    }

    const language = preferredLanguage();
    root.lang = language;

    function translate(scope) {
        for (const element of scope.querySelectorAll('[data-i18n]')) {
            // Inline links, emphasis, line breaks and their event handlers stay intact.
            const copy = portfolioCopy[element.dataset.i18n].it;
            const parts = Array.isArray(copy) ? copy : [copy];
            const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
            let index = 0;
            while (walker.nextNode()) {
                const node = walker.currentNode;
                if (node.data.trim()) node.data = parts[index++];
            }
        }
        for (const element of scope.querySelectorAll('[data-i18n-attr]')) {
            for (const mapping of element.dataset.i18nAttr.split(/\s+/)) {
                const [name, key] = mapping.split(':');
                if (['aria-label', 'alt', 'title', 'content'].includes(name)) {
                    element.setAttribute(name, portfolioCopy[key].it);
                }
            }
        }
    }

    function carryLanguage(lang) {
        // file: storage can be isolated per document. Keep hashes and external links intact.
        for (const link of document.querySelectorAll('a[href]')) {
            if (!/^[\w-]+\.html(?:#|$)/.test(link.getAttribute('href'))) continue;
            const target = new URL(link.href);
            target.searchParams.set('lang', lang);
            link.href = target.href;
        }
    }

    function choose(lang) {
        let useUrl = filePreview;
        try {
            localStorage.setItem('lang', lang);
        } catch {
            useUrl = true;
        }
        if (language === lang) {
            if (useUrl) carryLanguage(lang);
        } else if (useUrl || valid(requested)) {
            const target = new URL(location.href);
            if (useUrl) target.searchParams.set('lang', lang);
            else target.searchParams.delete('lang');
            location.replace(target.href);
        } else {
            location.reload();
        }
    }

    if (language === 'it') {
        translate(document.head);
        root.style.visibility = 'hidden';
    }

    // "interactive" fires after parsing and before the deferred scroll initializers.
    document.addEventListener('readystatechange', () => {
        try {
            if (language === 'it') translate(document.body);
            if (valid(requested) || filePreview) carryLanguage(language);
            const group = document.querySelector('.language-switch');
            if (!group) return;
            // Leave Space to the focused button, away from Locomotive's page scroll.
            group.addEventListener('keydown', event => {
                if (event.key === ' ') event.stopPropagation();
            });
            for (const button of group.querySelectorAll('button[data-lang]')) {
                const lang = button.dataset.lang;
                button.setAttribute('aria-pressed', String(lang === language));
                button.addEventListener('click', () => choose(lang));
            }
            group.hidden = false;
        } finally {
            root.style.removeProperty('visibility');
        }
    }, { once: true });

    // Locomotive sets visibility on its sections, so hide the entire cached frame.
    window.addEventListener('pagehide', event => {
        if (event.persisted) root.style.opacity = '0';
    });
    window.addEventListener('pageshow', event => {
        if (!event.persisted) return;
        if (preferredLanguage() !== language) location.reload();
        else root.style.removeProperty('opacity');
    });
})();
