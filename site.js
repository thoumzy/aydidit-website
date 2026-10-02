// Philosophy: one scene per slice of the tall section's scroll progress.
const philo = document.querySelector('.philo');
if (philo) {
  const scenes = philo.querySelectorAll('.scene');
  const dots = philo.querySelectorAll('.scene-dots span');
  let current = -1;
  const update = () => {
    const r = philo.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
    const n = scenes.length;
    const sc = Math.min(n - 1, Math.floor(p * n));
    if (sc === current) return;
    current = sc;
    scenes.forEach((s, i) => {
      s.classList.toggle('on', i === sc);
      s.classList.toggle('past', i < sc);
    });
    dots.forEach((d, i) => d.classList.toggle('on', i === sc));
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
