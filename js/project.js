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

    // project title animation 
    var textWrapper = document.querySelector('.anime-js-title');
    textWrapper.innerHTML = textWrapper.textContent.replace(/\S/g, "<span class='letter'>$&</span>");

    // Keep each animated word on one line, and expose its full text to screen readers.
    textWrapper.setAttribute("aria-label", textWrapper.textContent);
    const grouped = document.createDocumentFragment();
    let word;
    for (const node of Array.from(textWrapper.childNodes)) {
        if (node.nodeType === Node.TEXT_NODE) {
            word = null;
            grouped.append(node);
        } else {
            if (!word) {
                word = document.createElement("span");
                word.className = "word";
                word.setAttribute("aria-hidden", "true");
                grouped.append(word);
            }
            word.append(node);
        }
    }
    textWrapper.replaceChildren(grouped);

    anime.timeline()
        .add({
            targets: '.anime-js-title .letter',
            translateY: [60, 0],
            translateZ: 0,
            opacity: [0, 1],
            easing: "easeOutExpo",
            duration: 1200,
            delay: (el, i) => 600 + 30 * i
        });

    // project subtitle animation 
    TweenMax.from(".project__container-subtitle", 2, {
        y: 10,
        opacity: 0,
        ease: Expo.easeInOut
    });

    // project image fade 
    TweenMax.from(".project__image-one", 2, {
        opacity: 0,
        ease: Expo.easeInOut
    });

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
