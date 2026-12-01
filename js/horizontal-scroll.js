const gallery = document.querySelector('#project-list');
const controls = document.querySelector('.rail-controls');
const previous = controls.querySelector('.rail-prev');
const next = controls.querySelector('.rail-next');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateControls() {
  const maxScroll = gallery.scrollWidth - gallery.clientWidth;
  controls.hidden = maxScroll < 2;
  previous.disabled = gallery.scrollLeft <= 1;
  next.disabled = gallery.scrollLeft >= maxScroll - 1;
}

function advance(direction) {
  const cards = gallery.children;
  const step = cards[1].offsetLeft - cards[0].offsetLeft;
  const position = gallery.scrollLeft / step;
  const targetIndex = direction > 0 ? Math.floor(position + 0.02) + 1 : Math.ceil(position - 0.02) - 1;
  gallery.scrollTo({ left: targetIndex * step, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}

previous.addEventListener('click', () => advance(-1));
next.addEventListener('click', () => advance(1));
gallery.addEventListener('scroll', updateControls, { passive: true });
window.addEventListener('resize', updateControls);

// Native horizontal swipes and modified wheel gestures keep their browser behavior.
gallery.addEventListener('wheel', (event) => {
  if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) > 0.5 || !event.deltaY) return;
  const maxScroll = gallery.scrollWidth - gallery.clientWidth;
  if ((event.deltaY > 0 && gallery.scrollLeft >= maxScroll - 1) ||
      (event.deltaY < 0 && gallery.scrollLeft <= 1)) return;
  const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? gallery.clientWidth : 1;
  event.preventDefault();
  gallery.scrollLeft += event.deltaY * units;
}, { passive: false });

updateControls();
