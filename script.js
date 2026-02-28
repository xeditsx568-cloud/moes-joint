/**
 * Mo's Joint — Restaurant website scripts
 * Sticky nav, mobile menu, smooth scroll, form, scroll animations
 */

(function () {
  'use strict';

  var header = document.getElementById('header');
  var mobileNav = document.getElementById('mobileNav');
  var menuToggle = document.querySelector('.menu-toggle');
  var navLinks = document.querySelectorAll('.nav-link, .mobile-nav .nav-link');
  var contactForm = document.getElementById('contactForm');
  var yearEl = document.getElementById('year');

  function updateHeaderScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', function () {
    updateHeaderScroll();
  }, { passive: true });
  updateHeaderScroll();

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.forEach(function (link) {
      if (link.closest('.mobile-nav')) {
        link.addEventListener('click', function () {
          mobileNav.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        var id = href.slice(1);
        var target = document.getElementById(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  var animated = document.querySelectorAll('.animate');

  function checkVisible() {
    var windowHeight = window.innerHeight;
    var reveal = 80;

    animated.forEach(function (el) {
      if (!el || el.classList.contains('visible')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top <= windowHeight - reveal) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', function () {
    checkVisible();
  }, { passive: true });
  window.addEventListener('load', checkVisible);
  checkVisible();

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('name');
      var phoneInput = document.getElementById('phone');
      var messageInput = document.getElementById('message');
      var btn = contactForm.querySelector('button[type="submit"]');

      if (!nameInput || !phoneInput) return;

      var originalText = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;

      setTimeout(function () {
        btn.textContent = 'Sent!';
        btn.style.background = '#22c55e';
        nameInput.value = '';
        phoneInput.value = '';
        if (messageInput) messageInput.value = '';

        setTimeout(function () {
          btn.textContent = originalText;
          btn.disabled = false;
          btn.style.background = '';
        }, 2500);
      }, 600);
    });
  }

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
