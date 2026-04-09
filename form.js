/* =============================================
   PORTFOLIO — form.js
   Handles: Custom cursor, loader, navbar scroll,
   reveal animations, skill bars, stat counters,
   and contact form validation + submission
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ──────────────────────────── */
  const cursor    = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursorDot');
  let mouseX = 0, mouseY = 0;
  let curX = 0,   curY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  function animateCursor() {
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    cursor.style.left = curX + 'px';
    cursor.style.top  = curY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  /* ── PAGE LOADER ────────────────────────────── */
  const loader     = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');
  let progress = 0;

  const loadInterval = setInterval(() => {
    progress += Math.random() * 18 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadInterval);
      setTimeout(() => {
        loader.classList.add('hidden');
        // trigger hero animations after load
        document.body.style.overflow = 'auto';
      }, 300);
    }
    loaderFill.style.width = Math.min(progress, 100) + '%';
  }, 80);

  document.body.style.overflow = 'hidden';

  /* ── NAVBAR SCROLL ──────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ── SCROLL REVEAL ──────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObs.observe(el));

  /* ── SKILL BARS ─────────────────────────────── */
  const bars = document.querySelectorAll('.skill-bar');
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target.getAttribute('data-width');
        setTimeout(() => {
          entry.target.style.width = target + '%';
        }, 200);
        barObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => barObs.observe(bar));

  /* ── STAT COUNTER ANIMATION ─────────────────── */
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed  = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  }

  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObs.observe(el));

  /* ── SMOOTH NAV SCROLL ──────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── CONTACT FORM VALIDATION & SUBMISSION ───── */
  const form       = document.getElementById('contactForm');
  const successMsg = document.getElementById('successMsg');
  const submitBtn  = document.getElementById('submitBtn');

  const fields = {
    name:  { el: document.getElementById('fname'),  err: document.getElementById('err-name'),  label: 'Name' },
    phone: { el: document.getElementById('fphone'), err: document.getElementById('err-phone'), label: 'Phone' },
    email: { el: document.getElementById('femail'), err: document.getElementById('err-email'), label: 'Email' },
    desc:  { el: document.getElementById('fdesc'),  err: document.getElementById('err-desc'),  label: 'Message' },
  };

  function showError(field, msg) {
    field.err.textContent = msg;
    field.err.classList.add('show');
    field.el.style.borderBottomColor = '#e84545';
  }

  function clearError(field) {
    field.err.classList.remove('show');
    field.el.style.borderBottomColor = '';
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function isValidPhone(val) {
    return /^[\d\s\+\-\(\)]{7,15}$/.test(val);
  }

  // Live validation on blur
  fields.name.el.addEventListener('blur', () => {
    const v = fields.name.el.value.trim();
    if (!v) showError(fields.name, 'Name is required.');
    else if (v.length < 2) showError(fields.name, 'Name must be at least 2 characters.');
    else clearError(fields.name);
  });

  fields.phone.el.addEventListener('blur', () => {
    const v = fields.phone.el.value.trim();
    if (v && !isValidPhone(v)) showError(fields.phone, 'Enter a valid phone number.');
    else clearError(fields.phone);
  });

  fields.email.el.addEventListener('blur', () => {
    const v = fields.email.el.value.trim();
    if (!v) showError(fields.email, 'Email is required.');
    else if (!isValidEmail(v)) showError(fields.email, 'Enter a valid email address.');
    else clearError(fields.email);
  });

  fields.desc.el.addEventListener('blur', () => {
    const v = fields.desc.el.value.trim();
    if (!v) showError(fields.desc, 'Please write a short message.');
    else if (v.length < 10) showError(fields.desc, 'Message too short. Add more detail.');
    else clearError(fields.desc);
  });

  // Live clear on input
  Object.values(fields).forEach(f => {
    f.el.addEventListener('input', () => clearError(f));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    let valid = true;

    // Name
    const nameVal = fields.name.el.value.trim();
    if (!nameVal || nameVal.length < 2) {
      showError(fields.name, 'Please enter your full name.');
      valid = false;
    }

    // Phone (optional but validated if filled)
    const phoneVal = fields.phone.el.value.trim();
    if (phoneVal && !isValidPhone(phoneVal)) {
      showError(fields.phone, 'Enter a valid phone number.');
      valid = false;
    }

    // Email
    const emailVal = fields.email.el.value.trim();
    if (!emailVal) {
      showError(fields.email, 'Email is required.');
      valid = false;
    } else if (!isValidEmail(emailVal)) {
      showError(fields.email, 'Enter a valid email address.');
      valid = false;
    }

    // Message
    const descVal = fields.desc.el.value.trim();
    if (!descVal || descVal.length < 10) {
      showError(fields.desc, 'Please write at least 10 characters.');
      valid = false;
    }

    if (!valid) return;

    // Simulate sending
    const btnText = submitBtn.querySelector('.btn-text');
    btnText.textContent = 'Sending...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    setTimeout(() => {
      form.style.display = 'none';
      successMsg.classList.add('show');

      // Reset after 5s
      setTimeout(() => {
        form.style.display = 'block';
        successMsg.classList.remove('show');
        form.reset();
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        btnText.textContent = 'Send Message';
      }, 5000);
    }, 1600);
  });

  /* ── TILT EFFECT ON SKILL CARDS ─────────────── */
  document.querySelectorAll('.skill-item').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ── FLOATING CARDS PARALLAX ON HERO ───────── */
  window.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth  - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    document.querySelectorAll('.floating-card').forEach((fc, i) => {
      const depth = (i + 1) * 6;
      fc.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });

});
