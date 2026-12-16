(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !('IntersectionObserver' in window)) return;

    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'copy-filter-definitions');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML = '<defs><filter id="copy-ink-threshold" x="-50%" y="-50%" width="200%" height="200%"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140"/></filter></defs>';

    // Measure against the real typesetting before inserting any animation spans.
    function measureText(element) {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        const nodes = [];
        const lines = [];
        while (walker.nextNode()) {
            const node = walker.currentNode;
            const runs = [];
            for (const word of node.data.matchAll(/\S+/gu)) {
                range.setStart(node, word.index);
                range.setEnd(node, word.index + word[0].length);
                const rects = Array.from(range.getClientRects()).filter(rect => rect.width && rect.height);
                // Leave naturally hyphenated or broken long tokens in their original flow.
                if (rects.length !== 1) continue;
                const rect = rects[0];
                const center = rect.top + rect.height / 2;
                let line = lines.find(row => Math.abs(row.center - center) < rect.height / 2);
                if (!line) { line = { center }; lines.push(line); }
                const end = word.index + word[0].length;
                const last = runs[runs.length - 1];
                if (last && last.line === line && !node.data.slice(last.end, word.index).trim()) {
                    last.end = end;
                } else {
                    runs.push({ start: word.index, end, line });
                }
            }
            if (runs.length) nodes.push({ node, runs });
        }
        lines.sort((a, b) => a.center - b.center).forEach((line, index) => line.index = index);
        return { nodes, count: lines.length };
    }

    const active = new Map();
    function reveal(element) {
        if (motion.matches) return;
        const { nodes, count } = measureText(element);
        if (!count) return;
        const replacements = [];
        for (const { node, runs } of nodes) {
            const holder = document.createElement('span');
            holder.className = 'copy-ink-runs';
            let end = 0;
            for (const run of runs) {
                // Spaces stay in normal flow, including on either side of inline links.
                if (end < run.start) holder.append(node.data.slice(end, run.start));
                const layer = document.createElement('span');
                const ink = document.createElement('span');
                layer.className = 'copy-ink-line';
                ink.className = 'copy-ink-blur';
                ink.style.setProperty('--ink-delay', run.line.index * 100 + 'ms');
                ink.textContent = node.data.slice(run.start, run.end);
                layer.append(ink);
                holder.append(layer);
                end = run.end;
            }
            if (end < node.length) holder.append(node.data.slice(end));
            node.replaceWith(holder);
            replacements.push({ holder, node });
        }
        element.classList.add('copy-ink-revealing');
        function finish() {
            clearTimeout(timer);
            element.classList.remove('copy-ink-revealing');
            for (const { holder, node } of replacements) holder.replaceWith(node);
            active.delete(element);
        }
        const timer = setTimeout(finish, 1510 + (count - 1) * 100);
        active.set(element, finish);
    }

    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            const element = entry.target;
            if (!entry.isIntersecting || !element.classList.contains('copy-ink-pending')) continue;
            observer.unobserve(element);
            element.classList.remove('copy-ink-pending');
            reveal(element);
        }
    });

    // Arm the reveal in the head so the first paint can't expose the finished text.
    const root = document.documentElement;
    root.classList.add('copy-ink-preparing');
    document.addEventListener('DOMContentLoaded', () => {
        if (!motion.matches) {
            document.body.append(svg);
            const targets = document.querySelectorAll('main :is(h1, h2, p:not(.about__contact), .project-stack)');
            for (const target of targets) {
                if (target.contains(document.activeElement)) continue;
                target.classList.add('copy-ink-pending');
                observer.observe(target);
            }
        }
        root.classList.remove('copy-ink-preparing');
    }, { once: true });

    function finishActive() { active.forEach(finish => finish()); }
    let lastWidth = document.documentElement.clientWidth;
    window.addEventListener('resize', () => {
        const width = document.documentElement.clientWidth;
        if (width !== lastWidth) finishActive();
        lastWidth = width;
    }, { passive: true });
    window.addEventListener('pagehide', finishActive);
    window.addEventListener('beforeprint', finishActive);
    motion.addEventListener('change', () => {
        observer.disconnect();
        document.querySelectorAll('.copy-ink-pending').forEach(el => el.classList.remove('copy-ink-pending'));
        finishActive();
    });
    document.addEventListener('focusin', event => {
        const pending = event.target.closest('.copy-ink-pending');
        if (pending) {
            observer.unobserve(pending);
            pending.classList.remove('copy-ink-pending');
        }
        active.get(event.target.closest('.copy-ink-revealing'))?.();
    });
})();
