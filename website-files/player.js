/* Click-to-play: nothing is requested from Vimeo, YouTube or SoundCloud
   until a visitor presses play. The caption links to the original page.
   The player is told the site's address but not the page. */
document.addEventListener('click', e => {
  const b = e.target.closest('button[data-embed]');
  if (!b) return;
  const f = document.createElement('iframe');
  f.src = b.dataset.embed;
  f.title = b.dataset.title;
  f.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin';
  f.className = b.className;
  f.style.cssText = b.style.cssText;
  b.replaceWith(f);
  f.focus();
});
