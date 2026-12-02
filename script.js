// Year
document.getElementById('yr').textContent = new Date().getFullYear();

// Close mobile menu on link click
document.querySelectorAll('#menu a').forEach(a =>
  a.addEventListener('click', () => document.getElementById('menu').classList.remove('open')));

// Animated counters
const counters = document.querySelectorAll('[data-count]');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
    let start = null;
    const tick = t => {
      if (!start) start = t;
      const p = Math.min((t - start) / 1400, 1);
      el.textContent = Math.floor(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN') + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    io.unobserve(el);
  });
}, { threshold: .5 });
counters.forEach(c => io.observe(c));

// Lead forms — TODO: connect to a backend / email service (e.g. Formspree, EmailJS, CRM) once the domain is live.
document.querySelectorAll('.lead-form').forEach(f => {
  f.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));
    console.log('Lead submitted:', data);
    f.querySelector('.form-ok').style.display = 'block';
    f.reset();
  });
});
