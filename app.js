// Aparición al hacer scroll + año del pie. Sin dependencias.
document.documentElement.classList.add('js');

document.getElementById('year').textContent = new Date().getFullYear();

const targets = document.querySelectorAll('.case, .plate, .steps li, .services li');
targets.forEach((el) => el.classList.add('reveal'));

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -6% 0px' }
  );
  targets.forEach((el) => io.observe(el));
} else {
  targets.forEach((el) => el.classList.add('in'));
}
