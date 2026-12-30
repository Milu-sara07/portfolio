/* =====================================================================
   MSV. — Milu Sara Varghese Portfolio Script
   Pure Vanilla JavaScript (ES6+) • Zero Dependencies
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const htmlEl = document.documentElement;

  /* -------------------------------------------------------------------
     1. DARK / LIGHT THEME SWITCH (persisted in localStorage)
     ------------------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
      themeToggle.setAttribute(
        'title',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#f6f4fb' : '#08070d');
    }
    try {
      localStorage.setItem('msv-theme', theme);
    } catch (err) {
      /* Safe fallback if storage is blocked */
    }
  }

  // Sync aria state with initial theme applied in <head>
  applyTheme(htmlEl.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* -------------------------------------------------------------------
     2. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(mobileMenu.hidden);
    });

    // Close menu when selecting a link
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    // Close when clicking outside the header
    document.addEventListener('click', (e) => {
      if (!mobileMenu.hidden && !e.target.closest('.site-header')) {
        setMenuOpen(false);
      }
    });

    // Reset if viewport widens past mobile breakpoint
    window.addEventListener('resize', () => {
      if (window.innerWidth > 880 && !mobileMenu.hidden) {
        setMenuOpen(false);
      }
    });
  }

  /* -------------------------------------------------------------------
     3. SCROLL PROGRESS BAR, HEADER STATE & BACK-TO-TOP BUTTON
     ------------------------------------------------------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTop');
  let scrollTicking = false;

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${progress.toFixed(2)}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollTop > 28);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollTop > 420);
    }
    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* -------------------------------------------------------------------
     4. ACTIVE NAVIGATION HIGHLIGHT (Scroll Spy)
     ------------------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav__link, .mobile-menu__link');

  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('is-active', matches);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* -------------------------------------------------------------------
     5. SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* -------------------------------------------------------------------
     6. TYPING EFFECT IN HERO
     ------------------------------------------------------------------- */
  const typedEl = document.getElementById('typedRole');
  const phrases = [
    'Creative Developer crafting modern UIs',
    'Tech Enthusiast exploring clean code',
    'AI Explorer building future-ready concepts',
    'Turning ideas into serene web experiences'
  ];

  if (typedEl && !prefersReducedMotion) {
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    function typeLoop() {
      const current = phrases[phraseIndex];

      if (isDeleting) {
        charIndex -= 1;
        typedEl.textContent = current.slice(0, charIndex);
      } else {
        charIndex += 1;
        typedEl.textContent = current.slice(0, charIndex);
      }

      let delay = isDeleting ? 34 : 58;

      if (!isDeleting && charIndex === current.length) {
        delay = 2100;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 360;
      }

      window.setTimeout(typeLoop, delay);
    }

    // Start gently after initial pause so hero reads clearly on load
    window.setTimeout(typeLoop, 2200);
  }

  /* -------------------------------------------------------------------
     7. INTERACTIVE SPOTLIGHT ON SKILL CARDS
     ------------------------------------------------------------------- */
  const spotlightCards = document.querySelectorAll('[data-spotlight]');
  spotlightCards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
    });
  });

  /* -------------------------------------------------------------------
     8. PROJECT CATEGORY FILTERING
     ------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !show);

        if (show) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* -------------------------------------------------------------------
     9. ACCESSIBLE PROJECT CONCEPT MODAL
     ------------------------------------------------------------------- */
  const projectData = {
    outfitly: {
      category: 'AI & Product Concept',
      badge: 'Concept Showcase',
      title: 'OUTFITLY — AI-Powered Fashion Styling',
      image: 'assets/images/project-outfitly.jpg',
      alt: 'OUTFITLY AI fashion styling platform concept visual',
      description:
        'A concept platform that reimagines everyday styling with intelligent outfit suggestions, cohesive color palettes, and serene editorial presentation. Designed to make personal fashion effortless and expressive.',
      highlights: [
        'Mood, occasion, and color-harmony driven outfit curation concepts.',
        'Modular digital wardrobe cards with clean visual hierarchy.',
        'Planned AI assistant exploration powered by Python workflows.',
        'Currently a concept showcase — live repo & demo links will be added soon.'
      ],
      tags: ['UI/UX Design', 'AI Concept', 'HTML5', 'CSS3', 'JavaScript', 'Python']
    },
    portfolio: {
      category: 'Web Design & Frontend',
      badge: 'Concept · Live Here',
      title: 'MSV. Personal Developer Portfolio',
      image: 'assets/images/project-portfolio.jpg',
      alt: 'MSV Personal Portfolio dark lavender glass interface visual',
      description:
        'A bespoke, zero-dependency personal portfolio crafted strictly with HTML5, CSS3, and vanilla JavaScript. Works offline directly by opening index.html with smooth theming, animations, and responsive craft.',
      highlights: [
        'Dual dark/light lavender design system with localStorage persistence.',
        'Interactive hero canvas particles, typing headline, and scroll reveals.',
        'Filterable project gallery, editable timeline, and accessible modal dialog.',
        'Built with semantic HTML, WCAG-mindful contrast, and reduced-motion support.'
      ],
      tags: ['HTML5', 'CSS3', 'Vanilla JS', 'Accessibility', 'Responsive Design']
    },
    experiments: {
      category: 'Creative Coding Lab',
      badge: 'Concept Showcase',
      title: 'Creative Web Experiments',
      image: 'assets/images/project-experiments.jpg',
      alt: 'Abstract lavender generative ribbons representing Creative Web Experiments',
      description:
        'An evolving visual playground for micro-interactions, lightweight canvas shaders, kinetic typography studies, and CSS motion explorations focused on polish and performance.',
      highlights: [
        'Cursor-responsive spotlight shaders and soft frosted glass surfaces.',
        'Minimalist kinetic text layouts and fluid CSS cubic-bezier motion.',
        'Lightweight, dependency-free Canvas API particle constellations.',
        'Currently a concept collection — individual demos will be linked soon.'
      ],
      tags: ['Canvas API', 'CSS Motion', 'Vanilla JS', 'Creative Code', 'UI/UX']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalImage = document.getElementById('modalImage');
  const modalBadge = document.getElementById('modalBadge');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalClose = document.getElementById('modalClose');
  const modalDismiss = document.getElementById('modalDismiss');
  const modalCta = document.getElementById('modalCta');
  let lastFocusedEl = null;

  function openModal(key) {
    const data = projectData[key];
    if (!modal || !data) return;

    lastFocusedEl = document.activeElement;
    modalImage.src = data.image;
    modalImage.alt = data.alt;
    modalBadge.textContent = data.badge;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.textContent = tag;
      modalTags.appendChild(li);
    });

    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.js-open-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-project'));
    });
  });

  if (modal) {
    modalClose.addEventListener('click', closeModal);
    modalDismiss.addEventListener('click', closeModal);
    modalCta.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* -------------------------------------------------------------------
     10. COPY EMAIL TO CLIPBOARD
     ------------------------------------------------------------------- */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'hello@example.com';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied!';
      } catch (err) {
        // Legacy fallback for file:// contexts without clipboard permission
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        copyEmailBtn.textContent = 'Copied!';
      }
      window.setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2200);
    });
  }

  /* -------------------------------------------------------------------
     11. CONTACT FORM (mailto: integration with inline validation)
     ------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const RECIPIENT_EMAIL = 'hello@example.com'; // Replace with your real email address

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('senderName');
      const emailInput = document.getElementById('senderEmail');
      const subjectInput = document.getElementById('messageSubject');
      const bodyInput = document.getElementById('messageBody');

      const fields = [nameInput, emailInput, subjectInput, bodyInput];
      fields.forEach((f) => f.classList.remove('is-invalid'));

      let hasError = false;
      fields.forEach((f) => {
        if (!f.value.trim()) {
          f.classList.add('is-invalid');
          hasError = true;
        }
      });

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailInput.value.trim() && !emailPattern.test(emailInput.value.trim())) {
        emailInput.classList.add('is-invalid');
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.classList.add('is-error');
        return;
      }

      if (hasError) {
        formStatus.textContent = 'Please complete all fields before sending.';
        formStatus.classList.add('is-error');
        return;
      }

      const subject = encodeURIComponent(`[MSV Portfolio] ${subjectInput.value.trim()}`);
      const body = encodeURIComponent(
        `Hi Milu,\n\n${bodyInput.value.trim()}\n\n—\nFrom: ${nameInput.value.trim()}\nReply-to: ${emailInput.value.trim()}`
      );

      formStatus.classList.remove('is-error');
      formStatus.textContent = 'Opening your email client with your message ready...';

      window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
    });
  }

  /* -------------------------------------------------------------------
     12. DYNAMIC COPYRIGHT YEAR
     ------------------------------------------------------------------- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* -------------------------------------------------------------------
     13. SUBTLE AMBIENT PARTICLE CONSTELLATION CANVAS (Hero)
     ------------------------------------------------------------------- */
  const canvas = document.getElementById('heroCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    const heroSection = document.getElementById('home');
    let width = 0;
    let height = 0;
    let particles = [];
    let animId = null;

    function resizeCanvas() {
      const rect = heroSection.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 700 ? 22 : 42;
      particles = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.8 + 0.8
      }));
    }

    function drawParticles() {
      const isLight = htmlEl.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(109, 40, 217, 0.32)' : 'rgba(196, 181, 253, 0.42)';
      const lineRGB = isLight ? '109, 40, 217' : '167, 139, 250';

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        // Connect nearby particles softly
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 135) {
            const alpha = (1 - dist / 135) * (isLight ? 0.12 : 0.16);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = window.requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    drawParticles();

    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resizeCanvas, 180);
    });

    // Pause animation when tab is hidden to save battery
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animId) {
        window.cancelAnimationFrame(animId);
        animId = null;
      } else if (!document.hidden && !animId) {
        drawParticles();
      }
    });
  }
});
