const root = document.documentElement;
try { root.dataset.theme = localStorage.getItem('theme') || 'dark'; } catch {}
document.getElementById('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});