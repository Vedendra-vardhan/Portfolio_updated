/* ============================================================
   VEDENDRA VARDHAN · AEROSPACE PORTFOLIO · script.js
   ============================================================ */

// ── CLOCK ──
const FORMSPREE_ENDPOINT =
  "https://formspree.io/f/mgoboojk";
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  const s = String(now.getSeconds()).padStart(2,'0');
  const el = document.getElementById('clock');
  if (el) el.textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();

// ── STARFIELD CANVAS ──
(function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, stars = [], nebulae = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    const count = Math.floor(W * H / 3000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5,
        a: Math.random(),
        speed: 0.0002 + Math.random() * 0.0005,
        phase: Math.random() * Math.PI * 2,
      });
    }
    // Shooting stars
    nebulae = Array.from({ length: 3 }, () => createNebula());
  }

  function createNebula() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      rx: 80 + Math.random() * 200,
      ry: 40 + Math.random() * 120,
      hue: Math.random() < 0.5 ? 30 : 200,
      a: 0.02 + Math.random() * 0.04,
    };
  }

  let shooters = [];
  function maybeShooter() {
    if (Math.random() < 0.003 && shooters.length < 3) {
      shooters.push({
        x: Math.random() * W,
        y: Math.random() * H * 0.4,
        vx: 4 + Math.random() * 6,
        vy: 2 + Math.random() * 4,
        len: 80 + Math.random() * 80,
        a: 1,
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    // Nebulae
    nebulae.forEach(n => {
      const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.rx);
      grad.addColorStop(0, `hsla(${n.hue},80%,50%,${n.a})`);
      grad.addColorStop(1, `hsla(${n.hue},80%,50%,0)`);
      ctx.save();
      ctx.scale(1, n.ry / n.rx);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(n.x, n.y * (n.rx / n.ry), n.rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Stars
    stars.forEach(s => {
      const pulse = 0.4 + 0.6 * Math.abs(Math.sin(t * s.speed * 1000 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,220,255,${s.a * pulse})`;
      ctx.fill();
    });

    // Shooting stars
    maybeShooter();
    shooters = shooters.filter(sh => sh.a > 0.01);
    shooters.forEach(sh => {
      const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.len, sh.y - sh.len * 0.5);
      grad.addColorStop(0, `rgba(255,200,100,${sh.a})`);
      grad.addColorStop(1, 'rgba(255,200,100,0)');
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(sh.x - sh.len, sh.y - sh.len * 0.5);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      sh.x += sh.vx;
      sh.y += sh.vy;
      sh.a -= 0.015;
    });

    // Grid overlay (subtle telemetry grid)
    ctx.strokeStyle = 'rgba(255,140,0,0.025)';
    ctx.lineWidth = 1;
    const gx = 80, gy = 80;
    for (let x = 0; x < W; x += gx) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += gy) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); createStars(); });
  resize();
  createStars();
  requestAnimationFrame(draw);
})();

// ── NAVBAR ──
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  updateActiveNav();
});

function updateActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const h = sec.offsetHeight;
    const id = sec.id;
    if (scrollY >= top && scrollY < top + h) {
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const navList = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navList.classList.toggle('open');
  hamburger.classList.toggle('open');
});
navLinks.forEach(a => {
  a.addEventListener('click', () => {
    navList.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// ── REVEAL ON SCROLL ──
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

// ── SKILL BARS ──
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        const w = bar.dataset.w;
        setTimeout(() => { bar.style.width = w + '%'; }, 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-cluster').forEach(c => barObserver.observe(c));

// ── CONTACT FORM ──
function sendMessage() {
  const name    = document.getElementById('f-name').value.trim();
  const email   = document.getElementById('f-email').value.trim();
  const msg     = document.getElementById('f-msg').value.trim();
  const status  = document.getElementById('form-status');
  const btn     = document.getElementById('send-btn');

  if (!name || !email || !msg) {
    status.textContent = '⚠ ALL FIELDS REQUIRED';
    status.className = 'form-status err';
    return;
  }
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) {
    status.textContent = '⚠ INVALID FREQUENCY (EMAIL)';
    status.className = 'form-status err';
    return;
  }

  btn.textContent = 'TRANSMITTING...';
  btn.disabled = true;
  status.textContent = '';

  //actually send the message via Formspree
  async function sendMessage() {

  const name = document.getElementById("f-name").value.trim();
  const email = document.getElementById("f-email").value.trim();
  const msg = document.getElementById("f-msg").value.trim();

  const status = document.getElementById("form-status");
  const btn = document.getElementById("send-btn");

  if (!name || !email || !msg) {
    status.textContent = "⚠ ALL FIELDS REQUIRED";
    return;
  }

  btn.disabled = true;
  btn.textContent = "TRANSMITTING...";

  try {

    const response = await fetch(FORMSPREE_ENDPOINT, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name,
        email,
        message: msg
      })

    });

    if (response.ok) {

      status.textContent =
        "✓ MESSAGE SENT SUCCESSFULLY";

      document.getElementById("f-name").value = "";
      document.getElementById("f-email").value = "";
      document.getElementById("f-msg").value = "";

    } else {

      status.textContent =
        "⚠ FAILED TO SEND MESSAGE";

    }

  } catch (err) {

    status.textContent =
      "⚠ NETWORK ERROR";

  }

  btn.disabled = false;
  btn.textContent = "TRANSMIT MESSAGE";
}
}

// ── CUSTOM CURSOR TRAIL ──
(function cursor() {
  const dots = [];
  const N = 6;
  for (let i = 0; i < N; i++) {
    const d = document.createElement('div');
    d.style.cssText = `
      position:fixed; pointer-events:none; z-index:9999;
      width:${4 + i * 1.5}px; height:${4 + i * 1.5}px;
      border-radius:50%;
      background:rgba(255,140,0,${0.5 - i * 0.07});
      transform:translate(-50%,-50%);
      transition:left ${0.05 + i * 0.04}s, top ${0.05 + i * 0.04}s;
      mix-blend-mode:screen;
    `;
    document.body.appendChild(d);
    dots.push(d);
  }
  window.addEventListener('mousemove', e => {
    dots.forEach(d => {
      d.style.left = e.clientX + 'px';
      d.style.top  = e.clientY + 'px';
    });
  });
})();

// ── GLITCH TEXT EFFECT on hero name ──
(function glitch() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const targets = document.querySelectorAll('.name-line');
  targets.forEach(el => {
    const original = el.textContent;
    el.addEventListener('mouseenter', () => {
      let iter = 0;
      const iv = setInterval(() => {
        el.textContent = original.split('').map((c, i) => {
          if (i < iter) return original[i];
          return c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)];
        }).join('');
        if (iter >= original.length) clearInterval(iv);
        iter += 0.5;
      }, 30);
    });
  });
})();

// ── NAV SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── TYPING EFFECT for hero-pre ──
(function typeHeroPre() {
  const el = document.querySelector('.hero-pre');
  if (!el) return;
  const text = el.textContent;
  el.textContent = '';
  el.style.opacity = '1';
  let i = 0;
  setTimeout(() => {
    const iv = setInterval(() => {
      el.textContent = text.slice(0, i) + (i < text.length ? '█' : '');
      if (i >= text.length) clearInterval(iv);
      i++;
    }, 35);
  }, 400);
})();