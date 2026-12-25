(() => {
  const player = document.querySelector('#practice');
  const chapters = document.querySelector('.chapters');
  const cover = document.querySelector('.film-cover');
  const buttons = [...chapters.querySelectorAll('button')];
  let pendingStart = null;

  function playAt(start) {
    if (cover) {
      cover.hidden = true;
      player.hidden = false;
    }
    if (player.readyState >= 1) player.currentTime = start;
    else pendingStart = start;
    player.play().catch(() => player.focus({ preventScroll: true }));
    player.scrollIntoView({ block: 'nearest' });
  }

  player.addEventListener('loadedmetadata', () => {
    if (pendingStart !== null) player.currentTime = pendingStart;
    pendingStart = null;
  });
  if (cover) {
    cover.addEventListener('click', () => {
      playAt(0);
      player.focus({ preventScroll: true });
    });
    player.hidden = true;
    cover.hidden = false;
  }
  chapters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) playAt(Number(button.dataset.start));
  });
  function showChapter() {
    const position = player.currentTime;
    buttons.forEach((button, index) => {
      const end = buttons[index + 1]?.dataset.start ?? Infinity;
      const active = position >= button.dataset.start && position < end;
      button.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }
  player.addEventListener('timeupdate', showChapter);
  player.addEventListener('seeked', showChapter);
  chapters.hidden = false;
})();
