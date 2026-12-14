const menu = document.getElementById('menu');
const nav = document.querySelector('nav');
const links = [...nav.querySelectorAll('a')];

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
links.forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// highlight the menu item for the section on screen
function highlight() {
  let current = links[0], best = -Infinity;
  links.forEach(a => {
    const top = document.querySelector(a.hash).getBoundingClientRect().top;
    if (top <= 200 && top > best) { best = top; current = a; }
  });
  links.forEach(a => a.classList.toggle('active', a === current));
}
addEventListener('scroll', highlight);
highlight();

// sticky menu background
const header = document.querySelector('header');
const stick = () => header.classList.toggle('scrolled', scrollY > 30);
addEventListener('scroll', stick);
stick();

// typing headline
const role = document.getElementById('role');
const roles = ['ECE Student', 'UI/UX Designer'];
let r = 0, len = roles[0].length, step = -1;
function type() {
  len += step;
  role.textContent = roles[r].slice(0, len) || '\u00a0';
  let wait = step > 0 ? 110 : 60;
  if (len === roles[r].length) { step = -1; wait = 1800; }
  if (len === 0) { step = 1; r = (r + 1) % roles.length; }
  setTimeout(type, wait);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(type, 1800);

// contact form
const form = document.getElementById('form');
const note = document.getElementById('status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (form.action.includes('YOUR_FORM_ID')) {
    note.textContent = 'This form is not connected yet. Please use the email link below.';
    return;
  }
  note.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error();
    form.reset();
    note.textContent = 'Message sent. Thank you!';
  } catch {
    note.textContent = 'Message not sent. Please try again or use the email link below.';
  }
});