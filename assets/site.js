const scene = document.querySelector('[data-scene]');
const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const viewToggle = scene.querySelector('.view-toggle');
viewToggle.hidden = false;

viewToggle.addEventListener('click', () => {
  const angled = viewToggle.getAttribute('aria-pressed') !== 'true';
  viewToggle.setAttribute('aria-pressed', String(angled));
  scene.classList.toggle('scene-angled', angled);
  resetTilt();
});

scene.addEventListener('pointermove', (event) => {
  if (!motion.matches || scene.classList.contains('scene-angled')) return;
  const bounds = scene.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  scene.style.setProperty('--tilt-x', `${-y * 17}deg`);
  scene.style.setProperty('--tilt-y', `${x * 22}deg`);
});

function resetTilt() {
  scene.style.removeProperty('--tilt-x');
  scene.style.removeProperty('--tilt-y');
}

scene.addEventListener('pointerleave', resetTilt);
motion.addEventListener('change', resetTilt);

const purpose = document.querySelector('#visa-purpose');
const panels = [...document.querySelectorAll('.pathway-panel')];
const pathwayIds = new Set(panels.map(panel => panel.id));

function selectPathway(id) {
  purpose.value = id;
  panels.forEach(panel => { panel.hidden = panel.id !== id; });
}

function selectFromLocation() {
  const id = window.location.hash.slice(1);
  if (pathwayIds.has(id)) {
    selectPathway(id);
    document.getElementById(id).scrollIntoView({ behavior: 'instant' });
  }
}

selectPathway(pathwayIds.has(location.hash.slice(1)) ? location.hash.slice(1) : purpose.value);
purpose.closest('.finder-controls').hidden = false;

purpose.addEventListener('change', () => {
  selectPathway(purpose.value);
  if (pathwayIds.has(location.hash.slice(1))) {
    history.replaceState(history.state, '', '#' + purpose.value);
  }
});

document.querySelectorAll('a[href^="#path-"]').forEach(link => {
  link.addEventListener('click', () => selectPathway(link.hash.slice(1)));
});
window.addEventListener('hashchange', selectFromLocation);
