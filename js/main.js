/**
 * Amruta Appasaheb Patil - Personal Portfolio JavaScript
 * Modern iPortfolio dynamic interactions and micro-animations
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. Theme Management (Dark / Light Mode)
  // -------------------------------------------------------------------------
  const body = document.body;
  const themeToggleDesktop = document.getElementById('theme-toggle-desktop');
  const themeToggleMobile = document.getElementById('theme-toggle-mobile');

  // Load saved theme or default to dark
  const savedTheme = localStorage.getItem('amruta_theme') || 'dark';
  applyTheme(savedTheme);

  function applyTheme(theme) {
    body.setAttribute('data-theme', theme);
    localStorage.setItem('amruta_theme', theme);
    
    // Update button text / icons if desktop toggle
    const themeText = themeToggleDesktop?.querySelector('.theme-text');
    if (themeText) {
      themeText.textContent = theme === 'dark' ? 'Dark Mode' : 'Light Mode';
    }

    const mobileIcon = themeToggleMobile?.querySelector('.theme-icon');
    if (mobileIcon) {
      if (theme === 'dark') {
        mobileIcon.className = 'bx bx-sun theme-icon';
      } else {
        mobileIcon.className = 'bx bx-moon theme-icon';
      }
    }
  }

  function toggleTheme() {
    const currentTheme = body.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
  }

  if (themeToggleDesktop) themeToggleDesktop.addEventListener('click', toggleTheme);
  if (themeToggleMobile) themeToggleMobile.addEventListener('click', toggleTheme);

  // -------------------------------------------------------------------------
  // 2. Mobile Navigation Toggle & Backdrop
  // -------------------------------------------------------------------------
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const sidebar = document.getElementById('sidebar');
  const mobileBackdrop = document.getElementById('mobile-backdrop');

  function openMobileNav() {
    sidebar.classList.add('mobile-open');
    mobileBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    sidebar.classList.remove('mobile-open');
    mobileBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', () => {
      if (sidebar.classList.contains('mobile-open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileNav);
  }

  // Close mobile nav when clicking on any nav link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 1200) {
        closeMobileNav();
      }
    });
  });

  // -------------------------------------------------------------------------
  // 3. Dynamic Typewriter Effect in Hero
  // -------------------------------------------------------------------------
  const typedOutput = document.getElementById('typed-output');
  const phrases = [
    'B.Tech in E&TC (Pursuing)',
    'Electronics & Telecom Engineer',
    'Embedded Systems & IoT Enthusiast',
    'Diploma in E&TC Completed',
    'Circuit & Hardware Innovator',
    'Software & Web Developer'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 90;
  const deletingSpeed = 45;
  const pauseEnd = 1600;
  const pauseStart = 400;

  function typeEffect() {
    if (!typedOutput) return;

    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typedOutput.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedOutput.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let nextSpeed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      nextSpeed = pauseEnd;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      nextSpeed = pauseStart;
    }

    setTimeout(typeEffect, nextSpeed);
  }

  typeEffect();

  // -------------------------------------------------------------------------
  // 4. ScrollSpy: Highlight Active Nav Link on Scroll
  // -------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');

  function handleScrollSpy() {
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });

    // Back to Top Button Visibility
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      if (window.scrollY > 350) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', handleScrollSpy, { passive: true });
  handleScrollSpy(); // Initial check

  // Back to top click
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // -------------------------------------------------------------------------
  // 5. Animated Number Counters (Stats Section)
  // -------------------------------------------------------------------------
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  function animateCounters() {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 1800; // ms
      const stepTime = 20;
      const totalSteps = duration / stepTime;
      const increment = target / totalSteps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current);
        }
      }, stepTime);
    });
  }

  const statsSection = document.querySelector('.stats-container');
  if (statsSection && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          animateCounters();
          countersAnimated = true;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  } else if (statsSection) {
    animateCounters();
  }

  // -------------------------------------------------------------------------
  // 6. Skill Progress Bars Animation on Viewport
  // -------------------------------------------------------------------------
  const skillProgressFills = document.querySelectorAll('.progress-fill');
  
  if ('IntersectionObserver' in window) {
    const skillObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const targetWidth = fill.getAttribute('data-progress');
          fill.style.width = targetWidth;
          observer.unobserve(fill);
        }
      });
    }, { threshold: 0.2 });

    skillProgressFills.forEach(fill => skillObserver.observe(fill));
  } else {
    skillProgressFills.forEach(fill => {
      fill.style.width = fill.getAttribute('data-progress');
    });
  }

  // -------------------------------------------------------------------------
  // 7. Portfolio Projects Filtering
  // -------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // -------------------------------------------------------------------------
  // 8. Project Details Modal Logic
  // -------------------------------------------------------------------------
  const openModalBtns = document.querySelectorAll('.open-modal');
  const modals = document.querySelectorAll('.custom-modal');
  const closeModalBtns = document.querySelectorAll('.modal-close, .close-modal-btn');

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal(modal) {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetModal = btn.getAttribute('data-target');
      if (targetModal) openModal(targetModal);
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.custom-modal');
      closeModal(modal);
    });
  });

  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modals.forEach(modal => {
        if (modal.classList.contains('active')) closeModal(modal);
      });
    }
  });

  // -------------------------------------------------------------------------
  // 9. Contact Form Handling & Validation
  // -------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('form-toast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('user-name');
      const emailInput = document.getElementById('user-email');
      const subjectInput = document.getElementById('user-subject');
      const messageInput = document.getElementById('user-message');
      const submitBtn = document.getElementById('submit-btn');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnSpinner = submitBtn.querySelector('.btn-spinner');

      // Clear existing errors
      document.querySelectorAll('.form-error').forEach(err => err.textContent = '');
      document.querySelectorAll('input, textarea').forEach(el => el.classList.remove('input-error'));

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        showError(nameInput, 'name-error', 'Please enter your name.');
        isValid = false;
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim()) {
        showError(emailInput, 'email-error', 'Please enter your email address.');
        isValid = false;
      } else if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, 'email-error', 'Please enter a valid email address.');
        isValid = false;
      }

      // Validate Subject
      if (!subjectInput.value.trim()) {
        showError(subjectInput, 'subject-error', 'Please enter a subject.');
        isValid = false;
      }

      // Validate Message
      if (!messageInput.value.trim()) {
        showError(messageInput, 'message-error', 'Please write your message.');
        isValid = false;
      } else if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'message-error', 'Message must be at least 10 characters.');
        isValid = false;
      }

      if (!isValid) return;

      // Simulate sending
      submitBtn.disabled = true;
      btnText.style.display = 'none';
      btnSpinner.style.display = 'inline-flex';

      setTimeout(() => {
        submitBtn.disabled = false;
        btnText.style.display = 'inline-flex';
        btnSpinner.style.display = 'none';

        // Display Success Toast
        showToast('Thank you, ' + nameInput.value.trim() + '! Your message has been sent successfully to Amruta. She will contact you soon.', 'success');

        // Form Reset
        contactForm.reset();

        // Optional: Open mailto as a fallback trigger
        const mailtoLink = `mailto:amrutapatil0297@gmail.com?subject=${encodeURIComponent(subjectInput.value)}&body=${encodeURIComponent("From: " + nameInput.value + " (" + emailInput.value + ")\n\n" + messageInput.value)}`;
        console.log("Ready to mail:", mailtoLink);
      }, 1200);
    });
  }

  function showError(input, errorId, message) {
    input.classList.add('input-error');
    const errSpan = document.getElementById(errorId);
    if (errSpan) errSpan.textContent = message;
  }

  function showToast(message, type) {
    if (!toast) return;
    toast.textContent = message;
    toast.className = `form-toast ${type}`;
    
    setTimeout(() => {
      toast.className = 'form-toast';
    }, 6000);
  }

});
