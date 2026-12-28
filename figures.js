const autoplay = document.querySelector('#motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const canHover = matchMedia('(hover: hover)');
const figures = document.querySelectorAll('article svg');

document.querySelector('#background').open = matchMedia('(min-width: 721px)').matches;

function replay(figure) {
  figure.classList.remove('animating');
  // Flush the previous animation so an explicit click can restart it mid-play.
  figure.getBoundingClientRect();
  figure.classList.add('animating');
}

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (autoplay.checked && entry.intersectionRatio >= 0.4) {
      replay(entry.target);
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.4 });

for (const figure of figures) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'diagram';
  button.title = 'Replay diagram';
  button.setAttribute('aria-label', 'Replay diagram. ' + figure.getAttribute('aria-label'));
  figure.replaceWith(button);
  button.append(figure);
  button.addEventListener('click', () => replay(figure));
  button.addEventListener('pointerenter', () => {
    if (autoplay.checked && canHover.matches && !figure.getAnimations({ subtree: true }).length) {
      replay(figure);
      observer.unobserve(figure);
    }
  });
}

function updateAutoplay() {
  observer.disconnect();
  for (const figure of figures) {
    figure.classList.remove('animating');
    if (autoplay.checked) observer.observe(figure);
  }
}

function followSystem() {
  autoplay.checked = !reducedMotion.matches;
  updateAutoplay();
}

autoplay.parentElement.hidden = false;
autoplay.addEventListener('change', updateAutoplay);
reducedMotion.addEventListener('change', followSystem);
followSystem();
