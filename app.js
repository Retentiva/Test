// ======================================
// Retentiva — Landing Page Scripts
// ======================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar scroll effect ----
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Mobile menu toggle ----
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.style.display === 'flex';
    mobileMenu.style.display = isOpen ? 'none' : 'flex';
  });

  // Close mobile menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.style.display = 'none';
    });
  });

  // ---- Smooth scroll for anchor links ----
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

  // ---- Scroll-triggered entrance animations ----
  const animationTargets = [
    { selector: '.feature-card', delay: 0.07 },
    { selector: '.step', delay: 0.1 },
    { selector: '.testimonial', delay: 0.07 },
    { selector: '.pricing-card', delay: 0.1 },
    { selector: '.stat', delay: 0.08 },
  ];

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animationTargets.forEach(({ selector, delay }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity 0.5s ease ${i * delay}s, transform 0.5s ease ${i * delay}s`;
      observer.observe(el);
    });
  });

  // Trigger visible class = final state
  const visibleStyle = document.createElement('style');
  visibleStyle.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(visibleStyle);

  // ---- Flashcard reveal interaction ----
  const revealBtn = document.querySelector('.fc-reveal');
  const frontCard = document.querySelector('.flashcard--front');
  const backCard = document.querySelector('.flashcard--back');

  if (revealBtn) {
    revealBtn.addEventListener('click', () => {
      frontCard.style.transition = 'all 0.35s ease';
      frontCard.style.opacity = '0';
      frontCard.style.transform = 'translateX(-10px)';

      setTimeout(() => {
        frontCard.style.display = 'none';
        backCard.style.opacity = '1';
        backCard.style.transform = 'translateX(0) translateY(0) rotate(0)';
        backCard.style.zIndex = '2';
        backCard.style.transition = 'all 0.35s ease';
      }, 300);
    });

    // Rating buttons reset the card
    document.querySelectorAll('.fc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        backCard.style.opacity = '0.6';
        backCard.style.transform = 'translateX(8px) translateY(8px) rotate(1deg)';
        backCard.style.zIndex = '1';

        frontCard.style.display = 'flex';
        setTimeout(() => {
          frontCard.style.opacity = '1';
          frontCard.style.transform = 'translateX(0)';
        }, 50);
      });
    });
  }

  // ---- Animated stat counter ----
  const stats = document.querySelectorAll('.stat__number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => counterObserver.observe(stat));

  function animateCounter(el) {
    const text = el.textContent;
    const match = text.match(/[\d,.]+/);
    if (!match) return;

    const rawNum = parseFloat(match[0].replace(/,/g, ''));
    const prefix = text.slice(0, text.indexOf(match[0]));
    const suffix = text.slice(text.indexOf(match[0]) + match[0].length);
    const decimals = (match[0].includes('.')) ? match[0].split('.')[1].length : 0;

    const duration = 1600;
    const steps = 60;
    const increment = rawNum / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(increment * step, rawNum);
      const display = decimals
        ? current.toFixed(decimals)
        : Math.round(current).toLocaleString();
      el.textContent = prefix + display + suffix;

      if (step >= steps) {
        el.textContent = text;
        clearInterval(timer);
      }
    }, duration / steps);
  }

  // ---- Pricing toggle (annual/monthly) ----
  // Could be extended here if toggle buttons are added

  // ---- Hero badge pulse keep ----
  // Already handled via CSS animation

});
