// ===== Настройки сервера — поменяй под себя =====
const SERVER_IP = 'play.arkana.ru';

// ---------- навигация ----------
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const burger = document.getElementById('burger');
const links = document.getElementById('navLinks');
burger.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// ---------- копирование IP ----------
document.getElementById('ipText').textContent = SERVER_IP;
const toast = document.getElementById('toast');
let toastTimer;
function copyIp() {
  const done = () => {
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  };
  if (navigator.clipboard && isSecureContext) {
    navigator.clipboard.writeText(SERVER_IP).then(done, fallback);
  } else fallback();
  function fallback() {
    const t = document.createElement('textarea');
    t.value = SERVER_IP; document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (e) {}
    t.remove(); done();
  }
}
document.querySelectorAll('[data-ip]').forEach(b => b.addEventListener('click', copyIp));

// ---------- появление блоков при скролле ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    // лёгкая «лесенка» для соседних карточек
    const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    el.style.transitionDelay = (siblings.indexOf(el) % 4) * 90 + 'ms';
    el.classList.add('in');
    io.unobserve(el);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- параллакс главного фона ----------
const heroBg = document.getElementById('heroBg');
let mx = 0, my = 0;
addEventListener('mousemove', e => {
  mx = (e.clientX / innerWidth - 0.5);
  my = (e.clientY / innerHeight - 0.5);
}, { passive: true });

// ---------- частицы маны ----------
const cv = document.getElementById('sparks');
const ctx = cv.getContext('2d');
let W, H, parts = [];
const COLORS = ['180,124,255', '77,216,255', '255,209,102'];
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = Math.round(Math.min(90, W / 14));
  parts = Array.from({ length: n }, () => spawn(true));
}
function spawn(any) {
  return {
    x: Math.random() * W,
    y: any ? Math.random() * H : H + 10,
    s: Math.random() * 2.6 + 0.8,           // размер «пикселя»
    v: Math.random() * 0.5 + 0.2,            // скорость подъёма
    w: Math.random() * Math.PI * 2,          // фаза покачивания
    c: COLORS[Math.random() * 3 | 0],
    a: Math.random() * 0.6 + 0.3,
  };
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(t) {
  ctx.clearRect(0, 0, W, H);
  for (const p of parts) {
    p.y -= p.v;
    p.w += 0.02;
    const x = p.x + Math.sin(p.w) * 12 + mx * p.s * 10;
    if (p.y < -10) Object.assign(p, spawn(false));
    const fade = Math.min(1, p.y / (H * 0.5));
    ctx.fillStyle = `rgba(${p.c},${p.a * fade})`;
    ctx.shadowColor = `rgba(${p.c},1)`;
    ctx.shadowBlur = 8;
    ctx.fillRect(x, p.y, p.s, p.s);          // квадратные частицы — как в Minecraft
  }
  if (scrollY < innerHeight) {
    heroBg.style.transform = `translate3d(${mx * -18}px, ${my * -12 + scrollY * 0.25}px, 0) scale(1.05)`;
  }
  if (!reduce) requestAnimationFrame(frame);
}
addEventListener('resize', resize);
resize();
if (!reduce) setTimeout(() => requestAnimationFrame(frame), 600); // после анимации появления фона

// ---------- онлайн сервера ----------
async function loadStatus() {
  const dot = document.getElementById('statusDot');
  const online = document.getElementById('online');
  try {
    const r = await fetch('https://api.mcsrvstat.us/3/' + SERVER_IP);
    const d = await r.json();
    if (d.online) {
      dot.className = 'status on';
      animateNumber(online, d.players?.online ?? 0);
    } else {
      dot.className = 'status off';
      online.textContent = 'скоро';
      online.nextElementSibling.textContent = 'открытие';
    }
  } catch (e) {
    online.textContent = '—';
  }
}
function animateNumber(el, to) {
  const start = performance.now();
  const step = now => {
    const k = Math.min(1, (now - start) / 1200);
    el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
loadStatus();
setInterval(loadStatus, 60000);
