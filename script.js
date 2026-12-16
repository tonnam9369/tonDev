// Nav: shadow on scroll
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
}));

// Typing effect in hero
const words = ['เร็ว', 'สวย', 'ทันสมัย', 'ตอบโจทย์'];
const typed = document.getElementById('typed');
let wi = 0, ci = words[0].length, deleting = true;
function type() {
  const word = words[wi];
  typed.textContent = word.slice(0, ci);
  if (deleting) {
    ci--;
    if (ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; }
  } else {
    ci++;
    if (ci > words[wi].length) { deleting = true; ci = words[wi].length; setTimeout(type, 1600); return; }
  }
  setTimeout(type, deleting ? 70 : 120);
}
setTimeout(type, 1800);

// Reveal on scroll + count-up
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

function countUp(el) {
  const target = +el.dataset.target;
  const start = performance.now();
  const dur = 1400;
  const step = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
document.querySelectorAll('.count').forEach(countUp);

// Work filter
const chips = document.querySelectorAll('.chip');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const f = chip.dataset.filter;
  document.querySelectorAll('.work').forEach(w => {
    w.classList.toggle('hide', f !== 'all' && w.dataset.cat !== f);
  });
}));

// Contact form (front-end only)
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('input, textarea').forEach(f => {
    const valid = f.checkValidity() && f.value.trim() !== '';
    f.classList.toggle('invalid', !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    msg.textContent = 'กรุณากรอกข้อมูลให้ครบและอีเมลให้ถูกต้อง';
    msg.className = 'form-msg err';
    return;
  }
  msg.textContent = 'ขอบคุณครับ ได้รับข้อความแล้ว จะติดต่อกลับโดยเร็ว';
  msg.className = 'form-msg ok';
  form.reset();
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
