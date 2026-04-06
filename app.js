/* ===================================================
   AETHERA WORKS AND INNOVATIONS — Main App Script
   =================================================== */

'use strict';

/* ─── WAIT FOR DOM ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', init);

async function init() {
  initThreeJS();
  initParticles();
  initCursor();
  initNavbar();
  initCounters();
  initScrollAnimations();
  initContactForm();
  initServiceCards3D();
  initSmoothScroll();
  console.log('🚀 Aethera Works & Innovations — Website Loaded');
}

/* ═══════════════════════════════════════════════════
   THREE.JS — 3D ANIMATED BACKGROUND
   ═══════════════════════════════════════════════════ */
function initThreeJS() {
  if (typeof THREE === 'undefined') return;

  const canvas   = document.getElementById('bg-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 40;

  /* ─ Ambient + Point Lights ─ */
  scene.add(new THREE.AmbientLight(0x00d4ff, 0.3));
  const ptLight1 = new THREE.PointLight(0x00d4ff, 1.5, 100);
  ptLight1.position.set(20, 20, 20);
  scene.add(ptLight1);
  const ptLight2 = new THREE.PointLight(0x7b5fff, 1.2, 100);
  ptLight2.position.set(-20, -10, 10);
  scene.add(ptLight2);
  const ptLight3 = new THREE.PointLight(0xffc547, 0.8, 80);
  ptLight3.position.set(0, -30, -10);
  scene.add(ptLight3);

  /* ─ Floating Geometric Objects ─ */
  const objects = [];

  // Wireframe icosahedrons
  for (let i = 0; i < 12; i++) {
    const geo  = new THREE.IcosahedronGeometry(Math.random() * 2 + 0.5, 0);
    const mat  = new THREE.MeshStandardMaterial({
      color:     i % 3 === 0 ? 0x00d4ff : i % 3 === 1 ? 0x7b5fff : 0xffc547,
      wireframe: true,
      opacity:   0.25 + Math.random() * 0.35,
      transparent: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 80,
      (Math.random() - 0.5) * 60,
      (Math.random() - 0.5) * 40
    );
    mesh.userData = {
      rotX: (Math.random() - 0.5) * 0.01,
      rotY: (Math.random() - 0.5) * 0.01,
      rotZ: (Math.random() - 0.5) * 0.005,
      floatSpeed: 0.3 + Math.random() * 0.5,
      floatAmp:   0.5 + Math.random() * 1,
      originY:    mesh.position.y,
      phase:      Math.random() * Math.PI * 2,
    };
    scene.add(mesh);
    objects.push(mesh);
  }

  // Torus knots
  for (let i = 0; i < 4; i++) {
    const geo  = new THREE.TorusKnotGeometry(1 + Math.random(), 0.3, 80, 20);
    const mat  = new THREE.MeshStandardMaterial({
      color:       i % 2 === 0 ? 0x00d4ff : 0x7b5fff,
      wireframe:   true,
      opacity:     0.12,
      transparent: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 60,
      (Math.random() - 0.5) * 45,
      (Math.random() - 0.5) * 30 - 10
    );
    mesh.userData = {
      rotX: (Math.random() - 0.5) * 0.005,
      rotY: (Math.random() - 0.5) * 0.008,
      rotZ: 0,
      floatSpeed: 0.2,
      floatAmp:   0.8,
      originY:    mesh.position.y,
      phase:      Math.random() * Math.PI * 2,
    };
    scene.add(mesh);
    objects.push(mesh);
  }

  // Star field
  const starGeo = new THREE.BufferGeometry();
  const starCount = 3000;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i++) {
    starPos[i] = (Math.random() - 0.5) * 400;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, transparent: true, opacity: 0.6 });
  scene.add(new THREE.Points(starGeo, starMat));

  // Grid plane
  const gridHelper = new THREE.GridHelper(200, 40, 0x00d4ff, 0x00d4ff);
  gridHelper.material.opacity    = 0.035;
  gridHelper.material.transparent = true;
  gridHelper.position.y = -30;
  scene.add(gridHelper);

  /* ─ Mouse Parallax ─ */
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* ─ Resize ─ */
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  /* ─ Animation Loop ─ */
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    objects.forEach(obj => {
      obj.rotation.x += obj.userData.rotX;
      obj.rotation.y += obj.userData.rotY;
      obj.position.y  = obj.userData.originY +
        Math.sin(elapsed * obj.userData.floatSpeed + obj.userData.phase) * obj.userData.floatAmp;
    });

    // Camera parallax
    camera.position.x += (mouseX * 3 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 2 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    // Animate point lights
    ptLight1.position.x = Math.sin(elapsed * 0.5) * 25;
    ptLight1.position.y = Math.cos(elapsed * 0.3) * 20;
    ptLight2.position.x = Math.cos(elapsed * 0.4) * -20;
    ptLight2.position.y = Math.sin(elapsed * 0.6) * 15;

    renderer.render(scene, camera);
  }
  animate();
}

/* ═══════════════════════════════════════════════════
   PARTICLES
   ═══════════════════════════════════════════════════ */
function initParticles() {
  const overlay = document.getElementById('particleOverlay');
  if (!overlay) return;

  const colors = ['rgba(0,212,255,', 'rgba(123,95,255,', 'rgba(255,197,71,'];

  for (let i = 0; i < 50; i++) {
    const p     = document.createElement('div');
    p.className = 'particle';
    const size  = Math.random() * 4 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left  = Math.random() * 100;
    const dur   = 6 + Math.random() * 14;
    const delay = Math.random() * 10;
    const opacity = 0.15 + Math.random() * 0.5;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      background:${color}${opacity});
      left:${left}%;
      animation-duration:${dur}s;
      animation-delay:${delay}s;
    `;
    if (Math.random() > 0.6) {
      // Some as tiny lines
      p.style.width  = '1px';
      p.style.height = (20 + Math.random() * 40) + 'px';
      p.style.borderRadius = '0';
    }
    overlay.appendChild(p);
  }
}

/* ═══════════════════════════════════════════════════
   CUSTOM CURSOR
   ═══════════════════════════════════════════════════ */
function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let fx = 0, fy = 0;

  document.addEventListener('mousemove', (e) => {
    cursor.style.left   = e.clientX + 'px';
    cursor.style.top    = e.clientY + 'px';
    // Smooth follower
    fx += (e.clientX - fx) * 0.15;
    fy += (e.clientY - fy) * 0.15;
    follower.style.left = e.clientX + 'px';
    follower.style.top  = e.clientY + 'px';
  });

  // Magnetic effect on buttons/links
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform   = 'translate(-50%,-50%) scale(1.8)';
      cursor.style.background  = 'var(--clr-secondary)';
      cursor.style.mixBlendMode = 'screen';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform   = 'translate(-50%,-50%) scale(1)';
      cursor.style.background  = 'var(--clr-primary)';
      cursor.style.mixBlendMode = '';
    });
  });
}

/* ═══════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════ */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  // Scroll sticky
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  });

  // Hamburger
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('mobile-open');
    });
  }

  // Close menu on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      navLinks.classList.remove('mobile-open');
    });
  });
}

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  const scrollY  = window.scrollY + window.innerHeight / 3;

  sections.forEach(sec => {
    const top    = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      links.forEach(l => l.classList.remove('active'));
      document.querySelector(`.nav-link[href="#${sec.id}"]`)?.classList.add('active');
    }
  });
}

/* ═══════════════════════════════════════════════════
   COUNTER ANIMATION
   ═══════════════════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-count]');
  let started    = false;

  const run = () => {
    if (started) return;
    const heroBottom = document.querySelector('.hero')?.getBoundingClientRect().bottom;
    if (heroBottom && heroBottom < window.innerHeight * 1.2) {
      started = true;
      counters.forEach(el => animateCounter(el));
    }
  };

  window.addEventListener('scroll', run);
  setTimeout(run, 500);
}

function animateCounter(el) {
  const target   = parseInt(el.dataset.count, 10);
  const duration = 1800;
  const start    = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  };
  requestAnimationFrame(tick);
}

/* ═══════════════════════════════════════════════════
   SCROLL ANIMATIONS (Intersection Observer)
   ═══════════════════════════════════════════════════ */
function initScrollAnimations() {
  // Animate elements on scroll
  const targets = [
    { selector: '.service-card',   initialStyle: 'opacity:0;transform:translateY(40px)',   delay: (i) => i * 80 },
    { selector: '.portfolio-card', initialStyle: 'opacity:0;transform:translateY(30px)',   delay: (i) => i * 60 },
    { selector: '.team-card',      initialStyle: 'opacity:0;transform:translateY(40px)',   delay: (i) => i * 100 },
    { selector: '.pillar',         initialStyle: 'opacity:0;transform:translateX(-20px)',  delay: (i) => i * 100 },
    { selector: '.info-card',      initialStyle: 'opacity:0;transform:translateX(-20px)',  delay: (i) => i * 80 },
  ];

  targets.forEach(({ selector, initialStyle, delay }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.cssText += `;${initialStyle};transition:opacity 0.7s ease ${delay(i)}ms,transform 0.7s ease ${delay(i)}ms`;
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'none';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(({ selector }) => {
    document.querySelectorAll(selector).forEach(el => observer.observe(el));
  });

  // About 3D card tilt on mouse
  const card = document.querySelector('.card-3d-inner');
  if (card) {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x    = (e.clientX - rect.left) / rect.width  - 0.5;
      const y    = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateX(${-y * 15}deg) rotateY(${x * 15}deg) scale(1.03)`;
      card.style.animation = 'none';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.animation = '';
    });
  }
}

/* ═══════════════════════════════════════════════════
   3D TILT ON SERVICE CARDS
   ═══════════════════════════════════════════════════ */
function initServiceCards3D() {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x    = (e.clientX - rect.left) / rect.width  - 0.5;
      const y    = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-8px) perspective(600px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x    = (e.clientX - rect.left) / rect.width  - 0.5;
      const y    = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-6px) perspective(600px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ═══════════════════════════════════════════════════
   CONTACT FORM — with IndexedDB Save
   ═══════════════════════════════════════════════════ */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const submitBtn   = document.getElementById('submitBtn');
  const submitText  = document.getElementById('submitText');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;

    submitText.textContent  = 'Sending…';
    submitBtn.disabled      = true;
    submitBtn.style.opacity = '0.7';

    const data = {
      fname:   form.fname.value.trim(),
      lname:   form.lname.value.trim(),
      email:   form.email.value.trim(),
      phone:   form.phone.value.trim(),
    };

    try {
      // Save to IndexedDB
      const id = await saveContact(data);

      // Simulate network delay
      await delay(1000);

      // Success UI
      form.reset();
      success.style.display = 'block';
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      showToast('🎉 Message received! We\'ll be in touch soon.');
      console.log(`✅ Contact saved with ID: ${id}`, data);

    } catch (err) {
      console.error('DB save failed:', err);
      showToast('⚠️ Could not save locally, but your message was noted!');
      success.style.display = 'block';
    } finally {
      submitText.textContent  = 'Send Message';
      submitBtn.disabled      = false;
      submitBtn.style.opacity = '1';
    }
  });

  // Input animations
  form.querySelectorAll('input, textarea, select').forEach(el => {
    el.addEventListener('focus',  () => el.closest('.form-group')?.classList.add('focused'));
    el.addEventListener('blur',   () => el.closest('.form-group')?.classList.remove('focused'));
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(input => {
    input.style.borderColor = '';
    if (!input.value.trim()) {
      input.style.borderColor = 'rgba(255,107,107,0.6)';
      input.style.boxShadow   = '0 0 0 3px rgba(255,107,107,0.1)';
      shakeElement(input);
      valid = false;
    } else {
      input.style.boxShadow = '';
    }
  });

  const emailInput = form.querySelector('#email');
  if (emailInput && emailInput.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
    emailInput.style.borderColor = 'rgba(255,107,107,0.6)';
    shakeElement(emailInput);
    showToast('⚠️ Please enter a valid email address.');
    valid = false;
  }
  return valid;
}

function shakeElement(el) {
  el.animate([
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(6px)'  },
    { transform: 'translateX(-4px)' },
    { transform: 'translateX(4px)'  },
    { transform: 'translateX(0)'    },
  ], { duration: 300, easing: 'ease-out' });
}

/* ═══════════════════════════════════════════════════
   SMOOTH SCROLL
   ═══════════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      const target   = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
}

/* ═══════════════════════════════════════════════════
   TOAST NOTIFICATION
   ═══════════════════════════════════════════════════ */
function showToast(msg, duration = 4000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

/* ─── Utility ─────────────────────────────────────── */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
