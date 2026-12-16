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
        // Locomotive bypasses the anchor's native scroll margin below the fixed menu.
        const scene = document.getElementById(location.hash.slice(1));
        if (scene?.classList.contains("skill-scene")) {
            scroll.scrollTo(scene, -parseFloat(getComputedStyle(scene).scrollMarginTop));
        }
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
