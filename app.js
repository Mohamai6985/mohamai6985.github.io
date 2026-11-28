// Filtros de proyectos + aparición al hacer scroll + año del pie.
document.documentElement.classList.add('js');

const grid = document.getElementById('grid');
const buttons = [...document.querySelectorAll('[data-filter]')];
const cards = [...grid.querySelectorAll('.card')];
const empty = document.getElementById('empty');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    buttons.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const filter = btn.dataset.filter;
    let shown = 0;
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.cat.split(' ').includes(filter);
      card.classList.toggle('is-hidden', !match);
      if (match) shown++;
    });
    empty.hidden = shown > 0;
  });
});

const targets = document.querySelectorAll('.feature, .card, .steps li, .stack__col');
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
    { rootMargin: '0px 0px -8% 0px' }
  );
  targets.forEach((el) => io.observe(el));
} else {
  targets.forEach((el) => el.classList.add('in'));
}

document.getElementById('year').textContent = new Date().getFullYear();
