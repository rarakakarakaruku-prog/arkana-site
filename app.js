// =====================================================================
//  НАСТРОЙКИ — всё, что нужно менять, находится здесь
// =====================================================================
const SERVER_IP = 'play.arkana.ru';
const PROMO = { code: 'ARKANA', percent: 20, ends: '2027-01-31T23:59:59+03:00' };
// Ссылка на донат-сервис (EasyDonate, TradeMC и т.п.). Пока пусто — показываем «оплата скоро».
const PAY_URL = '';

// price: число в рублях или null (тогда показывается «… ₽»)
const SHOP = {
  ranks: {
    num: '01', title: 'Привилегии', img: 'img/cat-ranks.jpg', c: '#ffd166',
    desc: 'Выдаются навсегда на весь сезон. Бонусы складываются с наградами за игру.',
    items: [
      { id: 'strannik', ico: '🗡️', name: 'Странник', c: '#7ee0a1', price: null, sub: 'Старт для новичка',
        perks: ['Цветной ник в чате', '2 точки дома', '+10% к максимуму маны', 'Кит «Странник» раз в неделю'] },
      { id: 'knight', ico: '🛡️', name: 'Рыцарь', c: '#4dd8ff', price: null, sub: 'Для тех, кто в деле',
        perks: ['Всё из «Странника»', '/hat и /craft', 'Быстрее реген маны', '4 точки дома'] },
      { id: 'paladin', ico: '✝️', name: 'Паладин', c: '#ffd166', price: null, sub: 'Благословение Церкви', badge: 'Хит', hot: true,
        perks: ['Всё из «Рыцаря»', 'Аура лечения союзников', 'Слот на аукционе x2', 'Ежедневный бонус в рулетке', 'Титул «Паладин»'] },
      { id: 'lord', ico: '👑', name: 'Повелитель', c: '#ff4d6d', price: null, sub: 'Максимум власти', badge: 'Топ',
        perks: ['Всё из «Паладина»', 'Свой цвет и префикс', 'Питомец-демон', 'Голос в выборе ивентов', 'Эффект крыльев при полёте'] },
    ],
  },
  cases: {
    num: '02', title: 'Кейсы', img: 'img/cat-cases.jpg', c: '#b47cff',
    desc: 'Ключи открывают сундуки на спавне. Шансы каждого приза видны прямо в игре.',
    items: [
      { id: 'key-el', ico: '🔥', name: 'Ключ стихий', c: '#ff7a3d', price: null, sub: 'Огонь, вода, земля или воздух',
        perks: ['Случайная стихийная руна', 'Шанс на артефакт стихии', 'Зелья и мана-кристаллы'] },
      { id: 'key-church', ico: '✨', name: 'Ключ Церкви', c: '#ffd166', price: null, sub: 'Святые реликвии',
        perks: ['Освящённое оружие', 'Свитки благословения', 'Шанс на кольцо света'] },
      { id: 'key-lord', ico: '😈', name: 'Ключ Повелителя', c: '#ff4d6d', price: null, sub: 'Проклятый лут', badge: 'Хит', hot: true,
        perks: ['Демонические клинки', 'Проклятые амулеты', 'Шанс на питомца-беса'] },
      { id: 'key-leg', ico: '💎', name: 'Легендарный ключ', c: '#b47cff', price: null, sub: 'Только редкое и выше',
        perks: ['Гарантированно эпик+', 'Шанс на легендарный артефакт', 'Уникальные косметики'] },
    ],
  },
  coins: {
    num: '03', title: 'Валюта', img: 'img/cat-coins.jpg', c: '#4dffa6',
    desc: 'Аркониты — донат-валюта сервера. Тратятся в «Доме роскоши», на аукционе и в рулетке.',
    items: [
      { id: 'c100', ico: '🪙', name: '100 арконитов', c: '#7ee0a1', price: null, sub: 'Попробовать', perks: ['Зачисление мгновенно'] },
      { id: 'c500', ico: '💰', name: '500 арконитов', c: '#4dffa6', price: null, sub: '+5% бонусом', perks: ['+25 арконитов в подарок'] },
      { id: 'c1500', ico: '💎', name: '1 500 арконитов', c: '#4dd8ff', price: null, sub: '+10% бонусом', badge: 'Выгодно', hot: true,
        perks: ['+150 арконитов в подарок'] },
      { id: 'c5000', ico: '🏆', name: '5 000 арконитов', c: '#ffd166', price: null, sub: '+20% бонусом', perks: ['+1 000 арконитов в подарок', 'Титул «Меценат»'] },
    ],
  },
  kits: {
    num: '04', title: 'Наборы и услуги', img: 'img/artifacts.jpg', c: '#4dd8ff',
    desc: 'Готовые наборы для быстрого старта и полезные услуги.',
    items: [
      { id: 'kit-start', ico: '🎒', name: 'Набор новичка', c: '#7ee0a1', price: null, sub: 'Броня, еда, инструменты',
        perks: ['Железная броня с чарами', 'Набор инструментов', '64 еды и факелы'] },
      { id: 'kit-mage', ico: '🔮', name: 'Набор мага', c: '#b47cff', price: null, sub: 'Гримуар и мана', badge: 'Новое', hot: true,
        perks: ['Гримуар первого круга', '10 мана-кристаллов', 'Мантия мага'] },
      { id: 'kit-acc', ico: '💍', name: 'Сет аксессуаров', c: '#4dd8ff', price: null, sub: 'Ожерелье + 2 кольца',
        perks: ['Ожерелье стихии', 'Два кольца силы', 'Эмблема стороны'] },
      { id: 'unban', ico: '🔓', name: 'Разбан', c: '#ff7a3d', price: null, sub: 'Второй шанс',
        perks: ['Снятие бана (не за читы)', 'Один раз за сезон'] },
    ],
  },
};

// =====================================================================
//  ДАЛЬШЕ — логика сайта
// =====================================================================
const $ = s => document.querySelector(s);
const money = p => p == null ? '… ₽' : p.toLocaleString('ru-RU') + ' ₽';

// ---------- навигация ----------
const nav = $('#nav');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
const links = $('#navLinks');
$('#burger').addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// ---------- копирование IP ----------
$('#ipText').textContent = SERVER_IP;
const toast = $('#toast');
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
function copyText(text, msg) {
  const done = () => showToast(msg);
  if (navigator.clipboard && isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
  else fallback();
  function fallback() {
    const t = document.createElement('textarea');
    t.value = text; document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (e) {}
    t.remove(); done();
  }
}
document.querySelectorAll('[data-ip]').forEach(b => b.addEventListener('click', () => copyText(SERVER_IP, 'IP скопирован — до встречи в игре!')));

// ---------- магазин: разделы ----------
let current = 'ranks';
function renderCat(key, scroll) {
  const cat = SHOP[key];
  current = key;
  document.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('active', b.dataset.cat === key));
  $('#storeKicker').textContent = '// раздел ' + cat.num;
  $('#storeTitle').textContent = cat.title;
  $('#storeDesc').textContent = cat.desc;
  $('#items').innerHTML = cat.items.map((it, i) => `
    <button class="item${it.hot ? ' hot' : ''}" data-id="${it.id}" style="--c:${it.c};animation-delay:${i * 60}ms">
      ${it.badge ? `<span class="badge">${it.badge}</span>` : ''}
      <span class="item-ico">${it.ico}</span>
      <h4>${it.name}</h4>
      <p class="sub">${it.sub}</p>
      <ul class="perks">${it.perks.slice(0, 3).map(p => `<li>${p}</li>`).join('')}</ul>
      <span class="row"><span class="price">${money(it.price)}</span><span class="buy">Подробнее</span></span>
    </button>`).join('');
  if (scroll) $('#store').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
document.querySelectorAll('.cat').forEach(b => b.addEventListener('click', () => renderCat(b.dataset.cat, true)));
document.querySelectorAll('#tabs button').forEach(b => b.addEventListener('click', () => renderCat(b.dataset.cat, false)));
$('#items').addEventListener('click', e => {
  const card = e.target.closest('.item');
  if (card) openItem(card.dataset.id);
});
renderCat('ranks', false);

// ---------- окошко товара ----------
const modal = $('#modal');
let openedItem = null;
function findItem(id) {
  for (const key in SHOP) {
    const it = SHOP[key].items.find(x => x.id === id);
    if (it) return { it, cat: SHOP[key] };
  }
}
function priceWithPromo(it) {
  const ok = $('#mPromo').value.trim().toUpperCase() === PROMO.code;
  if (it.price == null) return { text: money(null), ok };
  const p = ok ? Math.round(it.price * (100 - PROMO.percent) / 100) : it.price;
  return { text: money(p), ok };
}
function openItem(id) {
  const { it, cat } = findItem(id);
  openedItem = it;
  $('#mImg').style.backgroundImage = `url(${cat.img})`;
  const tag = $('#mTag');
  tag.textContent = cat.title;
  tag.style.setProperty('--c', it.c);
  $('#mTitle').textContent = it.name;
  $('#mTitle').style.color = it.c;
  $('#mDesc').textContent = it.sub;
  $('#mList').style.setProperty('--mc', it.c);
  $('#mList').innerHTML = it.perks.map(p => `<li>${p}</li>`).join('');
  $('#mPromo').value = '';
  $('#mMsg').textContent = '';
  $('#mNick').classList.remove('err');
  $('#mPrice').textContent = money(it.price);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
  setTimeout(() => $('#mNick').focus(), 250);
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lock');
}
modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
$('#mPromo').addEventListener('input', () => {
  const r = priceWithPromo(openedItem);
  $('#mPrice').textContent = r.text;
  $('#mMsg').textContent = r.ok ? `Промокод применён: −${PROMO.percent}%` : '';
});
$('#mBuy').addEventListener('click', () => {
  const nick = $('#mNick').value.trim();
  if (!/^[A-Za-z0-9_]{3,16}$/.test(nick)) {
    $('#mNick').classList.add('err');
    $('#mMsg').textContent = 'Введи ник: 3–16 символов, латиница, цифры и _';
    $('#mMsg').classList.add('bad');
    return;
  }
  $('#mNick').classList.remove('err');
  $('#mMsg').classList.remove('bad');
  if (PAY_URL) {
    const url = new URL(PAY_URL);
    url.searchParams.set('nick', nick);
    url.searchParams.set('item', openedItem.id);
    location.href = url.toString();
  } else {
    $('#mMsg').textContent = `Оплата подключается. ${openedItem.name} для ${nick} — скоро можно будет купить!`;
  }
});

// ---------- таймер акции ----------
const timerEl = $('#promoTimer');
function tick() {
  const left = new Date(PROMO.ends) - Date.now();
  if (left <= 0) { timerEl.textContent = 'акция завершена'; return; }
  const d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24, m = Math.floor(left / 6e4) % 60, s = Math.floor(left / 1e3) % 60;
  timerEl.textContent = `${d}д ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
tick(); setInterval(tick, 1000);

// ---------- появление блоков при скролле ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    el.style.transitionDelay = (siblings.indexOf(el) % 4) * 90 + 'ms';
    el.classList.add('in');
    io.unobserve(el);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- параллакс + искры (золото церкви и угли Повелителя) ----------
const heroBg = $('#heroBg');
let mx = 0, my = 0;
addEventListener('mousemove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
const cv = $('#sparks');
const ctx = cv.getContext('2d');
let W, H, parts = [];
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  parts = Array.from({ length: Math.round(Math.min(90, W / 14)) }, () => spawn(true));
}
function spawn(any) {
  const x = Math.random() * W;
  // слева — золотые искры церкви, справа — красные угли
  const left = x < W / 2;
  const pal = left ? ['255,209,102', '255,240,200'] : ['255,77,109', '255,122,61'];
  return { x, y: any ? Math.random() * H : H + 10, s: Math.random() * 2.6 + 0.8, v: Math.random() * 0.5 + 0.2,
    w: Math.random() * 6.3, c: pal[Math.random() * 2 | 0], a: Math.random() * 0.6 + 0.3 };
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame() {
  ctx.clearRect(0, 0, W, H);
  for (const p of parts) {
    p.y -= p.v; p.w += 0.02;
    const x = p.x + Math.sin(p.w) * 12 + mx * p.s * 10;
    if (p.y < -10) Object.assign(p, spawn(false));
    ctx.fillStyle = `rgba(${p.c},${p.a * Math.min(1, p.y / (H * 0.5))})`;
    ctx.shadowColor = `rgba(${p.c},1)`;
    ctx.shadowBlur = 8;
    ctx.fillRect(x, p.y, p.s, p.s);
  }
  if (scrollY < innerHeight) heroBg.style.transform = `translate3d(${mx * -18}px, ${my * -12 + scrollY * 0.25}px, 0) scale(1.05)`;
  if (!reduce) requestAnimationFrame(frame);
}
addEventListener('resize', resize);
resize();
if (!reduce) setTimeout(() => requestAnimationFrame(frame), 600);

// ---------- онлайн сервера ----------
async function loadStatus() {
  const dot = $('#statusDot'), online = $('#online');
  try {
    const d = await (await fetch('https://api.mcsrvstat.us/3/' + SERVER_IP)).json();
    if (d.online) {
      dot.className = 'status on';
      online.textContent = d.players?.online ?? 0;
      online.nextElementSibling.textContent = 'игроков онлайн';
    } else {
      dot.className = 'status off';
      online.textContent = 'скоро';
      online.nextElementSibling.textContent = 'открытие';
    }
  } catch (e) { online.textContent = '—'; }
}
loadStatus();
setInterval(loadStatus, 60000);
