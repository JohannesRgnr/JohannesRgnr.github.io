/* Light / dark mode. Follows the visitor's system setting until they use
   the switch; the choice is then remembered in their browser. */
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice = null;
  try { choice = localStorage.getItem('theme'); } catch {}
  const current = () => choice || (system.matches ? 'dark' : 'light');

  function apply() {
    const t = current();
    root.dataset.theme = t;
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = t === 'dark' ? '#15171e' : '#f6f8f9';
    document.querySelectorAll('.theme').forEach(b => {
      b.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
    });
  }
  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.head nav').forEach(nav => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'theme';
      b.addEventListener('click', () => {
        choice = current() === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('theme', choice); } catch {}
        apply();
      });
      nav.append(b);
    });
    apply();
  });
})();
