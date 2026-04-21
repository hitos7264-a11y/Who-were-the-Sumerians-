/* =====================================================
   シュメール人とは - メインJS
   ナビゲーション、ドロワー、アニメーション
   ===================================================== */

(function() {
  'use strict';

  // ---- DOM Ready ----
  const ready = (fn) => {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  };

  ready(() => {
    initDrawer();
    initHeaderScroll();
    initFadeUp();
    initBackToTop();
    initSmoothAnchor();
    markCurrentNav();
  });

  // ---- Drawer (サイドメニュー) ----
  function initDrawer() {
    const btn = document.querySelector('[data-drawer-open]');
    const closeBtn = document.querySelector('[data-drawer-close]');
    const drawer = document.querySelector('.drawer');
    const backdrop = document.querySelector('.drawer-backdrop');

    if (!btn || !drawer || !backdrop) return;

    const open = () => {
      drawer.classList.add('open');
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
    };

    btn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);

    // ESCキー
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  // ---- Header scroll ----
  function initHeaderScroll() {
    const header = document.querySelector('.app-header');
    if (!header) return;

    let lastScroll = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 8) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
      lastScroll = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- Fade Up アニメーション ----
  function initFadeUp() {
    const els = document.querySelectorAll('.fade-up');
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-in'));
      return;
    }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          obs.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

    els.forEach(el => obs.observe(el));
  }

  // ---- Back to Top ----
  function initBackToTop() {
    const btn = document.querySelector('.back-top');
    if (!btn) return;

    const onScroll = () => {
      if (window.scrollY > 600) btn.classList.add('visible');
      else btn.classList.remove('visible');
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Smooth scroll for anchor ----
  function initSmoothAnchor() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  // ---- アクティブリンクをマーク ----
  function markCurrentNav() {
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.drawer__link').forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;
      const file = href.split('/').pop();
      if (file === path) {
        link.classList.add('is-active');
      }
    });
  }
})();
