(() => {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const cellSize = 16;

    function makeBand(native = false) {
        const layer = document.createElement('div');
        layer.className = native ? 'page-dissolve' : 'page-dissolve fallback';
        layer.setAttribute('aria-hidden', 'true');
        (document.body || document.documentElement).append(layer);
        const cols = Math.ceil(layer.clientWidth / cellSize);
        const rows = Math.ceil(layer.clientHeight / cellSize);
        const cells = Array.from({ length: cols * rows }, () => ({
            threshold: Math.random() * 0.65,
            offset: (Math.random() - 0.5) * 0.15
        }));
        // Native transition pseudo-elements inherit from the document root.
        const style = native ? document.documentElement.style : layer.style;

        function paint(progress) {
            const centre = 1.5 * progress - 0.25;
            const first = Math.max(0, Math.floor((centre - 0.325) * rows));
            const end = Math.min(rows, Math.ceil((centre + 0.325) * rows));
            const runs = [];
            for (let row = first; row < end; row++) {
                const distance = (row + 0.5) / rows - centre;
                const scatter = Math.min(1, Math.max(0.3, Math.abs(distance) / 0.025));
                let start = -1;
                for (let col = 0; col <= cols; col++) {
                    const cell = col < cols ? cells[row * cols + col] : null;
                    const density = cell ? 1 - Math.abs(distance + cell.offset * scatter) / 0.25 : 0;
                    if (density > 0 && density * density > cell.threshold) {
                        if (start < 0) start = col;
                    } else if (start >= 0) {
                        const length = (col - start) * cellSize;
                        runs.push(`M${start * cellSize} ${row * cellSize}h${length}v${cellSize}h-${length}z`);
                        start = -1;
                    }
                }
            }
            const path = runs.join('');
            style.setProperty('--dissolve-cells', path ? `path("${path}")` : 'inset(100%)');
            if (!native) style.setProperty('--dissolve-edge', `${centre * 100}%`);
        }

        function remove() {
            style.removeProperty('--dissolve-cells');
            layer.remove();
        }
        return { paint, remove };
    }

    if ('onpagereveal' in window && location.protocol !== 'file:') {
        // A full-size gallery image opens in the browser's own image viewer.
        window.addEventListener('pageswap', ({ activation, viewTransition }) => {
            const destination = activation?.entry?.url;
            if (viewTransition && destination && /\.(?:jpe?g|webp|png|pdf)$/i.test(new URL(destination).pathname)) {
                viewTransition.ready.catch(() => {});
                viewTransition.skipTransition();
            }
        });
        window.addEventListener('pagereveal', async ({ viewTransition }) => {
            if (!viewTransition) return;
            if (reducedMotion.matches) {
                viewTransition.ready.catch(() => {});
                viewTransition.skipTransition();
                return;
            }
            const band = makeBand(true);
            let frame;
            viewTransition.finished.then(() => {
                cancelAnimationFrame(frame);
                band.remove();
            });
            // A second navigation or a hidden tab can skip this transition.
            try { await viewTransition.ready; } catch { return; }
            const reveal = document.getAnimations().find(a => a.animationName === 'dissolve-reveal');
            if (!reveal) return;
            function draw() {
                const progress = reveal.effect.getComputedTiming().progress;
                if (progress === null) return;
                band.paint(progress);
                if (progress < 1) frame = requestAnimationFrame(draw);
            }
            draw();
        });
        return;
    }

    // Older browsers and file previews can still animate a regular link out.
    let pending = null;
    document.addEventListener('click', event => {
        const link = event.target.closest?.('a[href]');
        if (!link || event.defaultPrevented || event.button !== 0 || reducedMotion.matches ||
            event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
            link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
        const target = new URL(link.href);
        if (target.origin !== location.origin || target.protocol !== location.protocol ||
            target.pathname === location.pathname || !/(?:\.html|\/)$/i.test(target.pathname)) return;
        if (pending) { event.preventDefault(); return; }
        const band = makeBand();
        event.preventDefault();
        pending = band;
        const start = performance.now();
        function draw(now) {
            if (pending !== band) return;
            const progress = Math.min(1, (now - start) / 500);
            band.paint(progress);
            if (progress < 1 && !reducedMotion.matches) requestAnimationFrame(draw);
            else location.assign(target.href);
        }
        requestAnimationFrame(draw);
    });
    window.addEventListener('pagehide', () => {
        pending?.remove();
        pending = null;
    });
})();
