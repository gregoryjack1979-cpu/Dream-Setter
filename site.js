/* Dream Setter — navigation, contact settings, and contact form.
   Calculator behaviour lives in app.js / model.js. */
(function () {
  'use strict';
  const cfg = Object.assign({ bookingUrl: '', phone: '', email: '' }, window.DreamSetterConfig || {});
  const $ = (id) => document.getElementById(id);

  /* ---- Mobile navigation ---- */
  const toggle = $('nav-toggle'), nav = $('site-nav'), header = document.querySelector('.site-header');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('nav-open')) { setNav(false); toggle.focus(); } });
  matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) setNav(false); });

  /* Header shadow once the page scrolls */
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---- Contact details from site-config.js ---- */
  if (/^https:\/\//i.test(cfg.bookingUrl)) { $('booking-link').href = cfg.bookingUrl; $('contact-booking').hidden = false; }
  if (cfg.phone) {
    const digits = cfg.phone.replace(/[^\d+]/g, '');
    const link = $('phone-link'); link.href = 'tel:' + (digits.startsWith('+') ? digits : '+1' + digits.replace(/^1/, '')); link.textContent = cfg.phone;
  }
  if (cfg.email) { const link = $('email-link'); link.href = 'mailto:' + cfg.email; link.textContent = cfg.email; }

  /* ---- Footer year ---- */
  $('year').textContent = String(new Date().getFullYear());
})();
