const scene = document.querySelector('.seascape');
const toggle = scene.querySelector('.motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function setRunning(running) {
  scene.classList.toggle('paused', !running);
  toggle.title = running ? '暂停动画' : '播放动画';
  toggle.setAttribute('aria-label', toggle.title);
}

setRunning(!reducedMotion.matches);
scene.classList.add('moving');
toggle.hidden = false;
toggle.addEventListener('click', () => setRunning(scene.classList.contains('paused')));
reducedMotion.addEventListener('change', event => setRunning(!event.matches));

const player = document.querySelector('#practice video');
const play = document.querySelector('.play-film');
player.controls = false;
play.hidden = false;
function playFilm() {
  player.controls = true;
  play.hidden = true;
  player.focus({ preventScroll: true });
  player.play().catch(() => player.focus());
}
play.addEventListener('click', playFilm);
document.querySelector('.watch').addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  player.scrollIntoView({ block: 'center' });
  playFilm();
});
