/**
 * K Vivek Vardhan – Portfolio  |  main.js
 * Handles: loading, typed.js, particles, AOS, scroll progress,
 *          scroll-to-top, navbar, mobile menu, counters, chart, contact form
 */

/* ─── 1. Loading Screen ──────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const screen = document.getElementById('loading-screen');
    if (screen) screen.classList.add('hidden');
  }, 1600);
});

/* ─── 2. Typed.js ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  if (typeof Typed !== 'undefined' && document.getElementById('typed-text')) {
    new Typed('#typed-text', {
      strings: [
        'AWS Cloud Engineer',
        'DevOps Enthusiast',
        'Backend Developer',
        'Problem Solver',
        'Serverless Architect'
      ],
      typeSpeed: 65,
      backSpeed: 40,
      backDelay: 1800,
      loop: true,
      cursorChar: '|'
    });
  }

  /* ─── 3. Particles.js ──────────────────────────────────── */
  if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 70, density: { enable: true, value_area: 900 } },
        color: { value: ['#00d4ff', '#7c3aed', '#ffffff'] },
        shape: { type: 'circle' },
        opacity: { value: 0.35, random: true, anim: { enable: true, speed: 0.6, opacity_min: 0.05, sync: false } },
        size: { value: 2.5, random: true },
        line_linked: {
          enable: true, distance: 140, color: '#00d4ff',
          opacity: 0.1, width: 1
        },
        move: {
          enable: true, speed: 0.9, direction: 'none',
          random: true, straight: false, out_mode: 'out', bounce: false
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 160, line_linked: { opacity: 0.3 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }

  /* ─── 4. AOS ───────────────────────────────────────────── */
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 80 });
  }

  /* ─── 5. Scroll Progress Bar ───────────────────────────── */
  const progressBar = document.getElementById('scroll-progress');
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  };

  /* ─── 6. Scroll-to-Top ─────────────────────────────────── */
  const scrollTopBtn = document.getElementById('scroll-top');
  const handleScrollTop = () => {
    if (scrollTopBtn) {
      if (window.scrollY > 320) scrollTopBtn.classList.add('visible');
      else scrollTopBtn.classList.remove('visible');
    }
  };
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─── 7. Navbar Scroll Effect ──────────────────────────── */
  const navbar = document.getElementById('navbar');
  const handleNavbar = () => {
    if (navbar) {
      if (window.scrollY > 20) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }
  };

  /* ─── 8. Navbar Active Link ────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const updateActiveLink = () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  };

  /* Combined scroll handler */
  window.addEventListener('scroll', () => {
    updateProgress();
    handleScrollTop();
    handleNavbar();
    updateActiveLink();
  }, { passive: true });

  // Initial call
  handleNavbar();

  /* ─── 9. Mobile Hamburger Menu ─────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinksMenu = document.getElementById('nav-links');

  if (hamburger && navLinksMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinksMenu.classList.toggle('open');
    });

    // Close menu on link click
    navLinksMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinksMenu.classList.remove('open');
      });
    });
  }

  /* ─── 10. Smooth Scroll for anchor links ───────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
        window.scrollTo({ top: target.offsetTop - navH, behavior: 'smooth' });
      }
    });
  });

  /* ─── 11. Animated Counters ────────────────────────────── */
  const animateCount = (el, target, duration = 1600) => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      el.textContent = Math.floor(start);
      if (start >= target) clearInterval(timer);
    }, 16);
  };

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (!el.dataset.animated) {
          el.dataset.animated = 'true';
          animateCount(el, parseInt(el.dataset.count));
        }
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  /* LeetCode counter */
  const lcNum = document.querySelector('.lc-num[data-count]');
  if (lcNum) {
    const lcObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !lcNum.dataset.animated) {
          lcNum.dataset.animated = 'true';
          animateCount(lcNum, parseInt(lcNum.dataset.count || 200));
        }
      });
    }, { threshold: 0.4 });
    lcObs.observe(lcNum);
  }

  /* ─── 12. Chart.js – LeetCode Problem Distribution ──────── */
  const lcCanvas = document.getElementById('lcChart');
  if (lcCanvas && typeof Chart !== 'undefined') {
    new Chart(lcCanvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Easy', 'Medium', 'Hard'],
        datasets: [{
          label: 'Problems Solved',
          data: [85, 90, 25],
          backgroundColor: [
            'rgba(16,185,129,0.7)',
            'rgba(0,212,255,0.7)',
            'rgba(239,68,68,0.7)'
          ],
          borderColor: [
            'rgba(16,185,129,1)',
            'rgba(0,212,255,1)',
            'rgba(239,68,68,1)'
          ],
          borderWidth: 1.5,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(15,23,42,0.9)',
            borderColor: 'rgba(0,212,255,0.3)',
            borderWidth: 1,
            titleColor: '#00d4ff',
            bodyColor: '#94a3b8'
          }
        },
        scales: {
          x: {
            ticks: { color: '#94a3b8', font: { size: 11 } },
            grid: { color: 'rgba(255,255,255,0.05)' }
          },
          y: {
            beginAtZero: true,
            ticks: { color: '#94a3b8', font: { size: 11 } },
            grid: { color: 'rgba(255,255,255,0.06)' }
          }
        }
      }
    });
  }

  /* ─── 13. Contact Form ─────────────────────────────────── */
  const contactForm = document.getElementById('contact-form');
  const submitBtn   = document.getElementById('submit-btn');
  const feedback    = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name    = document.getElementById('f-name').value.trim();
      const email   = document.getElementById('f-email').value.trim();
      const message = document.getElementById('f-message').value.trim();

      if (!name || !email || !message) {
        showFeedback('Please fill in all fields.', 'error');
        return;
      }

      // Button loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message })
        });
        const data = await res.json();

        if (data.success) {
          showFeedback(data.message, 'success');
          contactForm.reset();
        } else {
          showFeedback(data.message || 'Something went wrong. Please try again.', 'error');
        }
      } catch {
        showFeedback('Network error. Please try again later.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      }
    });
  }

  function showFeedback(msg, type) {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.className = 'form-feedback ' + type;
    setTimeout(() => { feedback.className = 'form-feedback'; }, 6000);
  }

}); // end DOMContentLoaded
