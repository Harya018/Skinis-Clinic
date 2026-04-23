// ═══════════════════════════════════════════════════════
// SKINIS CLINIC v2 — script.js
// Where Science Meets Beauty | Salem, Tamil Nadu
// ═══════════════════════════════════════════════════════

(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {

    // ── PAGE FADE IN ──────────────────────────────────
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    setTimeout(function() { document.body.style.opacity = '1'; }, 30);

    // ── PAGE TRANSITIONS (cross-page links) ───────────
    document.querySelectorAll('a[href]').forEach(function(link) {
      var href = link.getAttribute('href');
      if (!href) return;
      if (href.startsWith('#') || href.startsWith('mailto:') ||
          href.startsWith('tel:') || href.startsWith('http') ||
          href.startsWith('https') || link.target === '_blank') return;
      link.addEventListener('click', function(e) {
        e.preventDefault();
        document.body.style.opacity = '0';
        setTimeout(function() { window.location.href = href; }, 350);
      });
    });

    // ── NAVBAR SCROLL ─────────────────────────────────
    var navbar = document.getElementById('navbar');
    if (navbar) {
      window.addEventListener('scroll', function() {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
      }, { passive: true });
    }

    // ── HAMBURGER / MOBILE NAV ────────────────────────
    var hamburger = document.getElementById('hamburger');
    var mobileNav = document.getElementById('mobileNav');
    if (hamburger && mobileNav) {
      hamburger.addEventListener('click', function() {
        var isOpen = mobileNav.classList.contains('open');
        mobileNav.classList.toggle('open', !isOpen);
        hamburger.textContent = isOpen ? '☰' : '✕';
      });
      // Close on outside click
      document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target)) {
          mobileNav.classList.remove('open');
          hamburger.textContent = '☰';
        }
      });
    }

    // Mobile dropdown toggle
    var mobileDropdown = document.getElementById('mobileCaresDropdown');
    if (mobileDropdown) {
      mobileDropdown.addEventListener('click', function() {
        var sub = document.getElementById('mobileSubLinks');
        if (sub) sub.style.display = sub.style.display === 'flex' ? 'none' : 'flex';
      });
    }

    // ── SCROLL REVEAL (IntersectionObserver) ──────────
    var revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (revealEls.length > 0 && 'IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = parseInt(el.dataset.delay) || 0;
            setTimeout(function() { el.classList.add('visible'); }, delay);
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

      revealEls.forEach(function(el) { observer.observe(el); });
    } else {
      // Fallback: make all visible
      revealEls.forEach(function(el) { el.classList.add('visible'); });
    }

    // ── HERO STAGGER ANIMATION ────────────────────────
    var heroItems = document.querySelectorAll('.hero-stagger');
    heroItems.forEach(function(el, i) {
      el.style.animationDelay = (i * 0.18) + 's';
      el.classList.add('hero-animate');
    });

    // ── COUNTER ANIMATION ─────────────────────────────
    function animateCounter(el) {
      var target = parseInt(el.dataset.target) || 0;
      var suffix = el.dataset.suffix || '';
      var duration = 2200;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var elapsed = timestamp - startTime;
        var progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.floor(eased * target);
        el.textContent = current.toLocaleString() + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target.toLocaleString() + suffix;
        }
      }
      requestAnimationFrame(step);
    }

    var counters = document.querySelectorAll('[data-target]');
    if (counters.length > 0 && 'IntersectionObserver' in window) {
      var counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      counters.forEach(function(c) { counterObserver.observe(c); });
    }

    // ── FAQ ACCORDION ─────────────────────────────────
    document.querySelectorAll('.faq-question').forEach(function(q) {
      q.addEventListener('click', function() {
        var item = q.closest('.faq-item');
        var isOpen = item.classList.contains('open');
        // Close all
        document.querySelectorAll('.faq-item.open').forEach(function(i) {
          i.classList.remove('open');
        });
        // Open clicked if was closed
        if (!isOpen) item.classList.add('open');
      });
    });

    // ── APPOINTMENT FORM ──────────────────────────────
    var apptForm = document.getElementById('appointmentForm');
    var formSuccess = document.getElementById('formSuccess');
    if (apptForm && formSuccess) {
      apptForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var btn = apptForm.querySelector('.form-submit');
        if (btn) {
          btn.textContent = 'Booking consultation...';
          btn.style.opacity = '0.75';
        }
        setTimeout(function() {
          formSuccess.classList.add('show');
        }, 900);
      });
    }

    // Set min date on appointment form
    var dateInput = document.getElementById('apptDate');
    if (dateInput) {
      var today = new Date();
      var y = today.getFullYear();
      var m = String(today.getMonth() + 1).padStart(2, '0');
      var d = String(today.getDate()).padStart(2, '0');
      dateInput.min = y + '-' + m + '-' + d;
    }

    // ── APPOINTMENT PAGE PROGRESS BAR ─────────────────
    var progressBar = document.getElementById('progressBar');
    if (progressBar) {
      window.addEventListener('scroll', function() {
        var winSc = document.documentElement.scrollTop;
        var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        progressBar.style.width = ((winSc / height) * 100) + '%';
      }, { passive: true });
    }

    // ── FIX 1: Dropdown hover safety (keep open while moving into menu) ─
    document.querySelectorAll('.nav-links .dropdown').forEach(function(item) {
      var timer;
      var menu = item.querySelector('.dropdown-menu');
      if (!menu) return;
      item.addEventListener('mouseenter', function() {
        clearTimeout(timer);
        menu.style.pointerEvents = 'all';
      });
      item.addEventListener('mouseleave', function() {
        timer = setTimeout(function() {
          menu.style.pointerEvents = 'none';
        }, 150);
      });
    });

    // ── ACTIVE NAV LINK ───────────────────────────────
    var currentFile = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a[data-page]').forEach(function(link) {
      if (link.dataset.page === currentFile) link.classList.add('active');
    });

    // ── SERVICE CARD HOVER SHADOW ─────────────────────
    document.querySelectorAll('.service-card, .treatment-det-card').forEach(function(card) {
      card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 24px 64px rgba(139,0,51,0.18)';
      });
      card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
      });
    });

    // ── SMOOTH SCROLL for hash links ──────────────────
    document.querySelectorAll('a[href^="#"]').forEach(function(a) {
      a.addEventListener('click', function(e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

  }); // end DOMContentLoaded

})();
