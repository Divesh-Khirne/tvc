/* ============================================================
   THE VOYAGE CLUB — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. NAVBAR — scroll shrink + active link highlight
  ---------------------------------------------------------- */
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  // Highlight active nav link
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Shrink navbar on scroll
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  /* ----------------------------------------------------------
     2. HAMBURGER MENU — mobile toggle
  ---------------------------------------------------------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* ----------------------------------------------------------
     3. FADE-IN ON SCROLL — IntersectionObserver
  ---------------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if (fadeEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    fadeEls.forEach(el => observer.observe(el));
  }

  /* ----------------------------------------------------------
     4. EVENTS FILTER — Upcoming / Past toggle
  ---------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const eventItems = document.querySelectorAll('[data-event-type]');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        eventItems.forEach(item => {
          if (filter === 'all' || item.dataset.eventType === filter) {
            item.style.display = '';
            // Re-trigger fade-in animation
            item.classList.remove('visible');
            setTimeout(() => item.classList.add('visible'), 30);
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* ----------------------------------------------------------
     5. CONTACT FORM — simple validation + success message
  ---------------------------------------------------------- */
  const contactForm = document.querySelector('#contactForm');
  const formSuccess = document.querySelector('.form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const required = contactForm.querySelectorAll('[required]');
      let valid = true;
      required.forEach(field => {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#f87171';
        } else {
          field.style.borderColor = '';
        }
      });

      if (!valid) return;

      // Simulate submission (replace with actual form handler / Formspree)
      contactForm.style.opacity = '0.5';
      contactForm.style.pointerEvents = 'none';

      setTimeout(() => {
        contactForm.style.display = 'none';
        if (formSuccess) {
          formSuccess.style.display = 'block';
        }
      }, 800);
    });
  }

  /* ----------------------------------------------------------
     6. COUNTER ANIMATION — animates numbers on scroll
  ---------------------------------------------------------- */
  const counters = document.querySelectorAll('.stat-num[data-count], .ach-num[data-count]');

  if (counters.length > 0) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-count'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            let current = 0;
            const step = Math.ceil(target / 60);
            const timer = setInterval(() => {
              current = Math.min(current + step, target);
              el.textContent = current + suffix;
              if (current >= target) clearInterval(timer);
            }, 20);
            countObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(c => countObserver.observe(c));
  }

  /* ----------------------------------------------------------
     7. SMOOTH SCROLL — for in-page anchor links
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

}); // end DOMContentLoaded
