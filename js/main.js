/* =====================================================================
   Angela Cave — interactions (vanilla JS, no dependencies)
   ===================================================================== */
(function () {
  'use strict';
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Header solid on scroll */
  var header = document.getElementById('header');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add('is-solid');
    else header.classList.remove('is-solid');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile drawer */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  function openDrawer() {
    if (!drawer) return;
    drawer.hidden = false;
    requestAnimationFrame(function () { drawer.classList.add('is-open'); });
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    window.setTimeout(function () { drawer.hidden = true; }, 320);
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      if (burger.getAttribute('aria-expanded') === 'true') closeDrawer();
      else openDrawer();
    });
    drawer.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeDrawer(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') closeDrawer();
    });
  }

  /* Reveal on scroll */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) {
      var parent = el.parentElement;
      if (parent) {
        var siblings = Array.prototype.filter.call(parent.children, function (c) {
          return c.classList && c.classList.contains('reveal');
        });
        var idx = siblings.indexOf(el);
        if (idx > 0) el.style.transitionDelay = Math.min(idx * 70, 280) + 'ms';
      }
      io.observe(el);
    });
  }

  /* Enquiry form -> composed mailto */
  var form = document.getElementById('enquiryForm');
  var status = document.getElementById('formStatus');
  function setStatus(msg, kind) {
    if (!status) return;
    status.textContent = msg;
    status.className = 'form__status' + (kind ? ' is-' + kind : '');
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        var firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        setStatus('Please add your name, email and a short message.', 'err');
        return;
      }
      var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var name = get('name'), email = get('email'), phone = get('phone'), message = get('message');
      var subject = 'Enquiry from ' + (name || 'the website') + ' — Parrots & Peonies';
      var lines = [
        'Hi Angela,',
        '',
        message,
        '',
        '— — —',
        'Name: ' + name,
        'Email: ' + email,
        phone ? 'Phone: ' + phone : '',
        '',
        'Sent from angelacave.com'
      ].filter(function (l) { return l !== ''; });
      window.location.href = 'mailto:cavea23@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(lines.join('\n'));
      setStatus('Opening your email app, ready to send to Angela.', 'ok');
    });
  }
})();
