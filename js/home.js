var blocks = document.getElementsByClassName("container__item");
var container = document.getElementsByClassName("container");
var hs = new HorizontalScroll.default({
    blocks: blocks,
    container: container,
    isAnimated: true,
    springEffect: 0.8,
});

const rail = container[0];
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hs.options.isAnimated = false;
    hs.vars.spring = 1;
}

const compactRail = matchMedia('(max-width: 560px), (orientation: landscape) and (max-height: 500px) and (max-width: 1000px)');
const cards = Array.from(rail.querySelectorAll('.project-card'));

// Use one gesture axis per event. Leave multi-touch and browser zoom alone.
hs.vs.off(hs._onScroll);
hs.vs.options.touchMultiplier = 1;
hs.vs.on(event => {
    if (event.originalEvent.ctrlKey || event.originalEvent.touches?.length > 1) return;
    hs._onScroll({ deltaY: Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY });
});

function cardPosition(card) {
    const item = card.parentElement;
    return Math.max(0, rail.offsetLeft + item.offsetLeft + (item.offsetWidth - innerWidth) / 2);
}

let stops = [];
function fitLastCard() {
    const nextStops = [0, ...cards.map(cardPosition)];
    const lastPosition = nextStops[nextStops.length - 1];
    if (compactRail.matches) {
        hs.vars.scrollRight = lastPosition;
        if (stops.length && stops[1] !== nextStops[1]) {
            // Keep the same card in view when the phone changes orientation.
            const current = nearestStop(stops, hs.vars.scrollTarget);
            hs.vars.scrollValue = hs.vars.scrollTarget = nextStops[current];
        }
    } else {
        const last = cards[cards.length - 1].parentElement;
        const minimumMargin = Math.max(0, 32 - (innerWidth - last.offsetWidth) / 2);
        hs.vars.scrollRight = Math.max(hs.vars.scrollRight, lastPosition + minimumMargin);
    }
    hs.vars.scrollTarget = Math.min(hs.vars.scrollRight, hs.vars.scrollTarget);
    stops = nextStops;
}

window.addEventListener('resize', fitLastCard);
fitLastCard();

function showCard(card) {
    hs.vars.scrollTarget = cardPosition(card);
}

function nearestStop(stops, value) {
    return stops.reduce((nearest, stop, index) =>
        Math.abs(stop - value) < Math.abs(stops[nearest] - value) ? index : nearest, 0);
}

let swipeStart;
window.addEventListener('touchstart', event => {
    swipeStart = compactRail.matches && event.touches.length === 1
        ? { position: hs.vars.scrollTarget, x: event.touches[0].clientX, y: event.touches[0].clientY }
        : null;
}, { passive: true });

window.addEventListener('touchend', event => {
    if (!swipeStart) return;
    const start = swipeStart;
    swipeStart = null;
    const point = event.changedTouches[0];
    const dx = start.x - point.clientX;
    const dy = start.y - point.clientY;
    const distance = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    const initial = nearestStop(stops, start.position);
    let next = nearestStop(stops, hs.vars.scrollTarget);
    if (Math.abs(distance) >= 40 && initial === next) {
        next = Math.max(0, Math.min(stops.length - 1, initial + Math.sign(distance)));
    }
    hs.vars.scrollTarget = stops[next];
}, { passive: true });
window.addEventListener('touchcancel', () => { swipeStart = null; });

rail.addEventListener('focusin', (event) => {
    if (event.target.matches('.project-card:focus-visible')) showCard(event.target);
});
function showSection(hash, focus = false) {
    const card = document.getElementById(hash.slice(1));
    if (!card?.matches('.project-card')) return;
    if (focus) card.focus({ preventScroll: true });
    showCard(card);
}

document.querySelectorAll('a[href="#skills"], a[href="#projects"]').forEach(link => {
    link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (location.hash !== link.hash) history.pushState(null, '', link.hash);
        showSection(link.hash, true);
    });
});

window.addEventListener('popstate', () => {
    if (location.hash) showSection(location.hash);
    else hs.vars.scrollTarget = 0;
});
showSection(location.hash);
hs.vars.scrollValue = hs.vars.scrollTarget;
