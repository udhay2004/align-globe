document.getElementById('yr').textContent = new Date().getFullYear();

// Header shadow / shrink on scroll
const hdr = document.getElementById('hdr');
const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const menu = document.getElementById('menu'), menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => { menu.classList.toggle('open'); menuBtn.classList.toggle('open'); });
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); menuBtn.classList.remove('open'); }));

// Scroll reveal
const revealer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) {
    const el = e.target; el.classList.add('in'); revealer.unobserve(el);
    // hand control back to each element's own hover transitions once revealed
    const d = parseFloat(getComputedStyle(el).transitionDelay) || 0;
    setTimeout(() => el.classList.remove('reveal', 'reveal-l', 'reveal-r'), (d + 1.1) * 1000);
  } });
}, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => revealer.observe(el));

// Animated counters
const counter = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
    let start = null;
    const tick = t => {
      if (!start) start = t;
      const p = Math.min((t - start) / 1800, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))).toLocaleString('en-IN') + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counter.unobserve(el);
  });
}, { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(c => counter.observe(c));

// Smooth FAQ accordion (one open at a time)
document.querySelectorAll('.faq details').forEach(d => {
  const ans = d.querySelector('.ans');
  d.querySelector('summary').addEventListener('click', e => {
    e.preventDefault();
    if (d.open) {
      ans.style.height = ans.scrollHeight + 'px';
      requestAnimationFrame(() => { ans.style.height = '0px'; });
      ans.addEventListener('transitionend', () => { d.open = false; ans.style.height = ''; }, { once: true });
    } else {
      document.querySelectorAll('.faq details[open]').forEach(o => o !== d && o.querySelector('summary').click());
      d.open = true;
      const h = ans.scrollHeight;
      ans.style.height = '0px';
      requestAnimationFrame(() => { ans.style.height = h + 'px'; });
      ans.addEventListener('transitionend', () => { ans.style.height = ''; }, { once: true });
    }
  });
});

// Lead forms — TODO: connect to an email service / CRM once the domain is live.
document.querySelectorAll('.lead-form').forEach(f => {
  f.addEventListener('submit', e => {
    e.preventDefault();
    f.querySelector('.form-ok').style.display = 'block';
    f.reset();
  });
});
