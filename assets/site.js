const scene = document.querySelector('[data-scene]');
const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

scene.addEventListener('pointermove', (event) => {
  if (!motion.matches) return;
  const bounds = scene.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  scene.style.setProperty('--tilt-x', `${-y * 9}deg`);
  scene.style.setProperty('--tilt-y', `${x * 11}deg`);
});

scene.addEventListener('pointerleave', () => {
  scene.style.removeProperty('--tilt-x');
  scene.style.removeProperty('--tilt-y');
});
