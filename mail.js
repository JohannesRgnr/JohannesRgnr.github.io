/* Builds the email link in the visitor's browser, so the address is not
   written out in the page source where simple scrapers look for it. */
document.querySelectorAll('.mail[data-user]').forEach(s => {
  const m = s.dataset.user + String.fromCharCode(64) + s.dataset.host + '.' + s.dataset.tld;
  const a = document.createElement('a');
  a.className = 'mail';
  a.href = 'mail' + 'to:' + m;
  a.textContent = m;
  s.replaceWith(a);
});
