/* ============================================
   MARC DURAN · marcduran.co
   script.js — Vanilla JS
   ============================================ */

(function () {
  'use strict';

  /* ──────────────────────────────────────────
     1. SCROLL REVEAL — IntersectionObserver
     ────────────────────────────────────────── */
  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ──────────────────────────────────────────
     2. FAQ ACORDEÓN
     ────────────────────────────────────────── */
  function initFAQ() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      if (!btn) return;

      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');

        // Close all
        items.forEach(function (i) {
          i.classList.remove('open');
          var q = i.querySelector('.faq-question');
          if (q) q.setAttribute('aria-expanded', 'false');
        });

        // Open clicked if was closed
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ──────────────────────────────────────────
     3. CTA TRACKING
     ────────────────────────────────────────── */
  function trackEvent(name, params) {
    // Google Analytics 4
    if (typeof gtag === 'function') {
      gtag('event', name, params || {});
    }
    // Meta Pixel
    if (typeof fbq === 'function') {
      fbq('track', name, params || {});
    }
  }

  function initCTATracking() {
    var ctaButtons = document.querySelectorAll('.btn-cta, .cta-link');
    ctaButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        trackEvent('cta_click', {
          button_text: btn.textContent.trim().slice(0, 60),
          page_location: window.location.href
        });
      });
    });
  }

  /* ──────────────────────────────────────────
     4. SCROLL DEPTH TRACKING
     ────────────────────────────────────────── */
  function initScrollDepth() {
    var milestones = [25, 50, 75, 100];
    var reached = {};

    function getScrollPercent() {
      var el = document.documentElement;
      var scrollTop = window.scrollY || el.scrollTop;
      var scrollHeight = el.scrollHeight - el.clientHeight;
      if (scrollHeight <= 0) return 100;
      return Math.round((scrollTop / scrollHeight) * 100);
    }

    function onScroll() {
      var pct = getScrollPercent();
      milestones.forEach(function (m) {
        if (pct >= m && !reached[m]) {
          reached[m] = true;
          trackEvent('scroll_depth', { depth_percent: m });
        }
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ──────────────────────────────────────────
     5. ENGAGED VISIT (30s)
     ────────────────────────────────────────── */
  function initEngagedVisit() {
    setTimeout(function () {
      trackEvent('engaged_visit', { time_seconds: 30 });
    }, 30000);
  }

  /* ──────────────────────────────────────────
     INIT
     ────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initFAQ();
    initCTATracking();
    initScrollDepth();
    initEngagedVisit();
  });
})();
