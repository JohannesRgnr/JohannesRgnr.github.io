/* Send links to the old Berta site to the matching page. */
const p = location.pathname;
const to = p.startsWith('/works-selection') ? '/works/'
  : p.startsWith('/coding-design-research/spatial') ? '/spatial/'
  : p.startsWith('/coding-design-research/conf') ? '/writing/'
  : p.startsWith('/coding-design-research') ? '/code/'
  : p.startsWith('/contact') ? '/#contact' : '';
if (to) location.replace(to);
