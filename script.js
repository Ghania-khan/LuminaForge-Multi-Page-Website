/* ============================================
   LuminaForge Digital Agency - Main Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initCounters();
  initBackToTop();
  initFAQ();
  initContactForm();
  initSmoothScroll();
  setActiveNavLink();
  setDynamicYear();
});

/* =====================
   THEME TOGGLE
   ===================== */
function initTheme() {
  const savedTheme = localStorage.getItem('luminaforge-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const toggleBtns = document.querySelectorAll('.theme-toggle');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('luminaforge-theme', next);
    });
  });
}

/* =====================
   NAVBAR
   ===================== */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function setActiveNavLink() {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html') || 
        (page === 'index.html' && href === 'index.html') ||
        (href === page)) {
      link.classList.add('active');
    }
  });
}

/* =====================
   MOBILE MENU
   ===================== */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.mobile-menu-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links .nav-link');

  if (!hamburger || !mobileMenu || !overlay) return;

  const openMenu = () => {
    hamburger.classList.add('active');
    mobileMenu.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    if (mobileMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  overlay.addEventListener('click', closeMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* =====================
   SCROLL REVEAL
   ===================== */
function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* =====================
   ANIMATED COUNTERS
   ===================== */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = prefersReducedMotion ? 0 : 2000;
    const start = 0;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (target - start) * eased);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    if (duration === 0) {
      el.textContent = target.toLocaleString() + suffix;
    } else {
      requestAnimationFrame(update);
    }
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

/* =====================
   BACK TO TOP
   ===================== */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =====================
   FAQ ACCORDION
   ===================== */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all
      faqItems.forEach(i => i.classList.remove('active'));
      
      // Open clicked if it wasn't active
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* =====================
   CONTACT FORM
   ===================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const charCounter = document.getElementById('charCounter');
  const submitBtn = form.querySelector('.form-submit');

  // Real-time validation
  const validators = {
    fullName: (value) => {
      if (!value.trim()) return 'Full name is required.';
      if (value.trim().length < 3) return 'Name must be at least 3 characters.';
      return '';
    },
    email: (value) => {
      if (!value.trim()) return 'Email address is required.';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.';
      return '';
    },
    subject: (value) => {
      if (!value.trim()) return 'Subject is required.';
      if (value.trim().length < 3) return 'Subject must be at least 3 characters.';
      return '';
    },
    message: (value) => {
      if (!value.trim()) return 'Message is required.';
      if (value.trim().length < 10) return 'Message must be at least 10 characters.';
      return '';
    }
  };

  const showError = (input, message) => {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.form-error');
    input.classList.remove('success');
    input.classList.add('error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  };

  const showSuccess = (input) => {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.form-error');
    input.classList.remove('error');
    input.classList.add('success');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
  };

  const clearState = (input) => {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.form-error');
    input.classList.remove('error', 'success');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
  };

  const validateField = (input, fieldName) => {
    const error = validators[fieldName](input.value);
    if (error) {
      showError(input, error);
      return false;
    } else {
      showSuccess(input);
      return true;
    }
  };

  // Character counter for message
  if (messageInput && charCounter) {
    messageInput.addEventListener('input', () => {
      const len = messageInput.value.length;
      charCounter.textContent = `${len} / 500 characters`;
      charCounter.classList.remove('warning', 'error');
      if (len > 450) charCounter.classList.add('warning');
      if (len > 500) charCounter.classList.add('error');
    });
  }

  // Real-time validation on blur and input
  [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
    if (!input) return;
    const fieldName = input.id === 'fullName' ? 'fullName' : input.id;

    input.addEventListener('blur', () => {
      if (input.value.trim()) {
        validateField(input, fieldName);
      }
    });

    input.addEventListener('input', () => {
      if (input.classList.contains('error') || input.classList.contains('success')) {
        validateField(input, fieldName);
      }
    });
  });

  // Form submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateField(nameInput, 'fullName');
    const isEmailValid = validateField(emailInput, 'email');
    const isSubjectValid = validateField(subjectInput, 'subject');
    const isMessageValid = validateField(messageInput, 'message');

    if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
      // Focus first invalid field
      const firstError = form.querySelector('.error');
      if (firstError) firstError.focus();
      return;
    }

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate submission (no backend)
    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;

      // Show success notification
      showFormNotification();

      // Clear form
      form.reset();
      [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        if (input) clearState(input);
      });
      if (charCounter) {
        charCounter.textContent = '0 / 500 characters';
        charCounter.classList.remove('warning', 'error');
      }
    }, 1500);
  });
}

function showFormNotification() {
  // Remove existing notification if any
  const existing = document.querySelector('.form-notification');
  if (existing) existing.remove();

  const notif = document.createElement('div');
  notif.className = 'form-notification';
  notif.innerHTML = `
    <div class="notif-icon">✓</div>
    <div class="notif-content">
      <h4>Message Received!</h4>
      <p>Thank you for reaching out. This is a demo form — no email was sent. We'll get back to you soon in a real scenario.</p>
    </div>
    <button class="notif-close" aria-label="Close notification">✕</button>
  `;

  document.body.appendChild(notif);

  // Trigger animation
  requestAnimationFrame(() => {
    notif.classList.add('show');
  });

  // Close button
  notif.querySelector('.notif-close').addEventListener('click', () => {
    notif.classList.remove('show');
    setTimeout(() => notif.remove(), 300);
  });

  // Auto dismiss
  setTimeout(() => {
    if (notif.parentNode) {
      notif.classList.remove('show');
      setTimeout(() => notif.remove(), 300);
    }
  }, 6000);
}

/* =====================
   SMOOTH SCROLL
   ===================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* =====================
   DYNAMIC YEAR
   ===================== */
function setDynamicYear() {
  const yearEls = document.querySelectorAll('.current-year');
  const year = new Date().getFullYear();
  yearEls.forEach(el => {
    el.textContent = year;
  });
}