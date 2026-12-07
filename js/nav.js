/* AppVexa Solutions — mobile menu toggle.
   The hamburger is a real button: it opens/closes the mobile menu on every
   tap, closes when a link is tapped, on Escape, on a tap outside the header,
   and when the viewport grows back to desktop width. */
(function () {
  var header = document.querySelector('.site-header');
  var burger = document.getElementById('nav-burger');
  var nav = document.getElementById('primary-nav');
  if (!header || !burger || !nav) return;

  function setOpen(open) {
    header.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  burger.addEventListener('click', function () {
    setOpen(!header.classList.contains('nav-open'));
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });

  document.addEventListener('click', function (e) {
    if (header.classList.contains('nav-open') && !header.contains(e.target)) setOpen(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 720) setOpen(false);
  });
})();
