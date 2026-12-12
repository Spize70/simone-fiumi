(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    // smooth scroll 
    const scroll = new LocomotiveScroll({
        el: document.querySelector('#js-scroll'),
        smooth: true,
        smoothMobile: true,
        inertia: 0.75
    });

    // Locomotive positions deep links in the gallery with a transform.
    // Safari can also scroll the document to the same anchor after loading.
    function resetNativeOffset() {
        if (window.scrollY) window.scrollTo(0, 0);
    }
    if (location.hash && document.body.classList.contains("skill-page") &&
        document.documentElement.classList.contains("has-scroll-smooth")) {
        window.addEventListener("scroll", resetNativeOffset, { passive: true });
        resetNativeOffset();
    }

    // Native focus scrolling also keeps the fixed menu reachable from the bottom.
    function useNativeScroll() {
        window.removeEventListener("scroll", resetNativeOffset);
        const section = document.querySelector("[data-scroll-section]");
        const transform = getComputedStyle(section).transform;
        const position = transform === "none" ? 0 : -new DOMMatrix(transform).m42;
        scroll.destroy();
        section.style.removeProperty("transform");
        section.style.removeProperty("visibility");
        document.querySelectorAll(".project__image").forEach(image => {
            image.style.removeProperty("transform");
        });
        window.scrollTo(0, position);
        window.removeEventListener("keydown", handleNavigationKey, true);
        reducedMotion.removeEventListener("change", useNativeScroll);
    }

    function handleNavigationKey(event) {
        if (["Tab", "Home", "End", "PageUp", "PageDown"].includes(event.key)) {
            useNativeScroll();
        }
    }

    window.addEventListener("keydown", handleNavigationKey, true);
    reducedMotion.addEventListener("change", useNativeScroll);
})();

// A single short canvas animation per interaction. The original img owns layout and links.
(() => {
    const images = [...document.querySelectorAll('.project-screenshot > img, .skill-art > img')];
    if (!images.length || !window.IntersectionObserver) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const visible = new Set();
    const played = new WeakSet();
    const duration = 820;
    let active = null;
    let frameId;

    function stop() {
        cancelAnimationFrame(frameId);
        if (!active) return;
        active.canvas.remove();
        active.canvas.width = active.canvas.height = 0;
        active = null;
    }

    function play(image) {
        if (document.hidden || reduced.matches || active?.image === image || !image.naturalWidth) return;
        const width = image.offsetWidth;
        const height = image.offsetHeight;
        if (!width || !height) return;
        played.add(image);
        stop();

        // Bound both the longest edge and total backing pixels, including on Retina screens.
        const scale = Math.min(1, 640 / Math.max(width, height), Math.sqrt(196608 / (width * height)));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(width * scale));
        canvas.height = Math.max(1, Math.floor(height * scale));
        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) return;
        canvas.className = 'image-mosaic';
        canvas.setAttribute('aria-hidden', 'true');
        Object.assign(canvas.style, {
            left: image.offsetLeft + 'px', top: image.offsetTop + 'px',
            width: width + 'px', height: height + 'px'
        });

        const w = canvas.width, h = canvas.height;
        const columns = Math.max(4, Math.min(12, Math.round(width / 52)));
        const rows = Math.max(2, Math.min(12, Math.round(columns * height / width)));
        const tileW = w / columns, tileH = h / rows;
        const cover = Math.max(width / image.naturalWidth, height / image.naturalHeight);
        const cropW = width / cover, cropH = height / cover;
        const [px, py] = getComputedStyle(image).objectPosition.split(' ').map(value => parseFloat(value) / 100);
        const cropX = (image.naturalWidth - cropW) * px, cropY = (image.naturalHeight - cropH) * py;
        const srcW = cropW / columns, srcH = cropH / rows;
        const detailZoom = 1.18;
        const detailX = cropX + (cropW - cropW / detailZoom) / 2;
        const detailY = cropY + (cropH - cropH / detailZoom) / 2;
        const radius = Math.hypot((columns - 1) / 2, (rows - 1) / 2);
        const tiles = Array.from({ length: columns * rows }, (_, i) => {
            const col = i % columns, row = Math.floor(i / columns);
            return {
                x: col * tileW, y: row * tileH, sx: cropX + col * srcW, sy: cropY + row * srcH,
                delay: .4 * Math.hypot(col - (columns - 1) / 2, row - (rows - 1) / 2) / radius
            };
        });

        // Project the visible faces as sheared strips sampling the already decoded photo.
        function face(sx, sy, sw, sh, x, y, fw, fh, rise, shade) {
            if (fw < .5) return;
            ctx.setTransform(1, rise / fw, 0, 1, x, y);
            ctx.drawImage(image, sx, sy, sw, sh, 0, 0, fw, fh);
            if (shade > 0) {
                ctx.globalAlpha = shade;
                ctx.fillStyle = '#080a0c';
                ctx.fillRect(0, 0, fw, fh);
                ctx.globalAlpha = 1;
            }
        }

        const start = performance.now();
        let lastPaint = -Infinity;
        function draw(now) {
            if (active?.canvas !== canvas) return;
            const progress = (now - start) / duration;
            if (progress >= 1 || image.offsetWidth !== width || image.offsetHeight !== height) {
                stop();
                playNext();
                return;
            }
            frameId = requestAnimationFrame(draw);
            if (now - lastPaint < 1000 / 30 - 2) return;
            lastPaint = now;
            canvas.style.transform = image.style.transform;
            canvas.style.opacity = image.style.opacity;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.fillStyle = '#151515';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(image, cropX, cropY, cropW, cropH, 0, 0, w, h);
            for (const tile of tiles) {
                const t = (progress - tile.delay) / .6;
                if (t <= 0 || t >= 1) continue;
                const angle = Math.PI * t * t * (3 - 2 * t);
                const sine = Math.sin(angle), cosine = Math.cos(angle);
                const inset = Math.min(tileW, tileH) * .075 * sine;
                const lift = tileH * .095 * Math.abs(Math.sin(2 * angle));
                const available = tileW - 2 * inset;
                const frontW = available * Math.abs(cosine) / (Math.abs(cosine) + sine);
                const sideW = available - frontW;
                const x = tile.x + inset, y = tile.y + inset;
                const height = tileH - 2 * inset - lift;
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                ctx.fillStyle = '#151515';
                ctx.fillRect(tile.x, tile.y, tileW, tileH);
                const sideOnLeft = cosine >= 0;
                face(tile.sx, tile.sy, srcW, srcH, x + (sideOnLeft ? sideW : 0),
                    y + (sideOnLeft ? 0 : lift), frontW, height, sideOnLeft ? lift : -lift, .24 * sine);
                // The side briefly reveals a closer crop; both endpoints reproduce the original.
                face(detailX + (tile.sx - cropX) / detailZoom,
                    detailY + (tile.sy - cropY) / detailZoom,
                    srcW / detailZoom, srcH / detailZoom, x + (sideOnLeft ? 0 : frontW),
                    y + (sideOnLeft ? lift : 0), sideW, height, sideOnLeft ? -lift : lift, .25 + .16 * (1 - sine));
            }
        }
        image.after(canvas);
        active = { image, canvas };
        draw(start);
    }

    function playNext() {
        if (active || reduced.matches || document.hidden) return;
        for (const image of visible) {
            if (!played.has(image) && image.naturalWidth) { play(image); break; }
        }
    }

    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            const image = entry.target;
            if (entry.isIntersecting && entry.intersectionRatio >= .25) visible.add(image);
            else {
                visible.delete(image);
                if (!entry.isIntersecting && active?.image === image) stop();
            }
        }
        playNext();
    }, { threshold: [0, .25] });

    for (const image of images) {
        observer.observe(image);
        image.addEventListener('load', playNext, { once: true });
        image.parentElement.addEventListener('pointerenter', event => {
            if (event.pointerType !== 'touch') play(image);
        });
        image.parentElement.addEventListener('focusin', event => {
            if (event.target.matches(':focus-visible')) play(image);
        });
    }
    window.addEventListener('pagehide', stop);
    window.addEventListener('pageshow', playNext);
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : playNext());
    reduced.addEventListener('change', () => reduced.matches ? stop() : playNext());
})();
