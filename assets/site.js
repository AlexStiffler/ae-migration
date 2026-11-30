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

const tablist = document.querySelector('.pathway-controls');
const tabs = [...tablist.querySelectorAll('button')];
const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

function selectPathway(index, focus = false) {
  tabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
  });
  if (focus) tabs[index].focus();
}

tablist.setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', () => selectPathway(index));
  tab.addEventListener('keydown', event => {
    const targets = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    selectPathway(targets[event.key], true);
  });
});
selectPathway(0);
tablist.hidden = false;
