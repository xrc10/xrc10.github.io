const motion = document.querySelector('#motion');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setPlaying(playing) {
  document.body.classList.toggle('playing', playing);
  motion.textContent = playing ? 'Pause diagrams' : 'Play diagrams';
}

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    entry.target.classList.toggle('visible', entry.isIntersecting);
  }
});

document.querySelectorAll('article svg').forEach(figure => observer.observe(figure));
motion.hidden = false;
motion.addEventListener('click', () => setPlaying(!document.body.classList.contains('playing')));
reducedMotion.addEventListener('change', () => setPlaying(!reducedMotion.matches));
setPlaying(!reducedMotion.matches);
