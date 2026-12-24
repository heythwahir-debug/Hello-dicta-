{
/* ---- Fill these in to make the contact section live ---- */
const CONTACT = {
  email: '',      // for example hello@yourdomain.com
  whatsapp: '',   // country code and number, digits only
  instagram: ''   // name without the @
};

const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Sample month ---- */
const G = '#0B3B2E', C = '#F4F1E6', O = '#FF8A5C', M = '#157A5B';
const KIND = {
  Reel:     {fill: O, ink: G, icon: '<path d="M7 4v16l13-8z"/>'},
  Post:     {fill: G, ink: C, icon: '<path d="M4 4h16v16H4z"/>'},
  Carousel: {fill: M, ink: C, icon: '<path d="M3 4h11v16H3zM16 6h2v12h-2zM20 8h1.6v8H20z"/>'},
  Story:    {fill: '#B9D8C6', ink: G, icon: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/>'}
};
// Post artwork, drawn from the circles and leaves in the logo
const word = (t, x, y, s, f) => `<text x="${x}" y="${y}" font-family="League Spartan,Futura,sans-serif" font-weight="700" font-size="${s}" letter-spacing="${-s * .04}" fill="${f}">${t}</text>`;
const ART = {
  cup: (a, b, c) => `<path fill="${a}" d="M0 0h400v320H0z"/><circle cx="212" cy="176" r="136" fill="${G}" opacity=".18"/><circle cx="200" cy="160" r="136" fill="${b}"/><path fill="${b}" d="M306 122h54a38 38 0 0 1 0 76h-54z"/><circle cx="200" cy="160" r="104" fill="#5A2E1B"/><circle cx="200" cy="160" r="92" fill="#8A4A2B"/><path fill="${c}" d="M200 222c-44-26-62-52-50-78 10-20 38-20 50 2 12-22 40-22 50-2 12 26-6 52-50 78z"/>`,
  mug: (a, b, c) => `<path fill="${a}" d="M0 0h400v320H0z"/><path fill="${G}" opacity=".16" d="M0 262h400v58H0z"/><path fill="none" stroke="${b}" stroke-width="22" d="M262 152h30a34 34 0 0 1 0 68h-30"/><path fill="${b}" d="M116 126h156v88a62 62 0 0 1-62 62h-32a62 62 0 0 1-62-62z"/><path fill="${c}" d="M160 92V66a26 26 0 1 1 26 26zM210 82V44a38 38 0 1 1 38 38z"/>`,
  sun: (a, b, c) => `<path fill="${a}" d="M0 0h400v320H0z"/><circle cx="280" cy="222" r="112" fill="${b}"/><path fill="${c}" d="M0 230h400v90H0z"/>`,
  tiles: (a, b, c) => `<path fill="${a}" d="M0 0h400v320H0z"/><path fill="${b}" d="M0 0h133v160A133 133 0 0 1 0 27zM267 160h133v160H267z"/><path fill="${c}" d="M133 160a67 67 0 0 1 134 0v160H133z"/><circle cx="333" cy="80" r="54" fill="${b}"/><path fill="${c}" d="M14 306V240a53 53 0 1 1 53 66z"/><circle cx="333" cy="240" r="40" fill="${a}"/>`,
  ask: (a, b, c) => `<path fill="${a}" d="M0 0h400v320H0z"/><path fill="${b}" d="M36 210V112a76 76 0 0 1 76-76h176a76 76 0 0 1 0 152H58z"/><path fill="${c}" d="M364 292v-44a44 44 0 0 0-44-44H200a44 44 0 0 0 0 88z"/>`
};
// day (1 to 28, starting on a Monday), kind, time, title, caption, art, extra lettering
const POSTS = [
  [1,'Post','9:00 am','Good morning, Monday','First cup of the week. Tell us your usual and we’ll have it ready.',['cup',O,C,C]],
  [3,'Story','12:30 pm','Hot or iced?','A quick poll. The winner is on offer this Friday.',['ask',M,C,O],word('Hot or iced?',72,128,42,G)],
  [5,'Reel','6:00 pm','Inside the kitchen','20 seconds of the morning bake, from flour to first tray.',['mug',G,C,O]],
  [6,'Post','10:00 am','Weekend hours','Open 8 to 8, both days. Bring a friend.',['sun',O,C,G],word('8 to 8',36,96,72,G)],
  [8,'Carousel','9:00 am','Five ways to order coffee','Swipe to find the one that suits you.',['tiles',C,G,O]],
  [10,'Story','5:00 pm','Something new is coming','A two-day countdown to the new menu.',['sun',G,O,M],word('2 days',36,92,68,C)],
  [12,'Reel','11:00 am','The new menu is here','Six new plates. Which one are you trying first?',['cup',M,C,O]],
  [13,'Post','10:00 am','Saturday special','Orange cold brew, today only.',['mug',O,G,C]],
  [15,'Carousel','9:00 am','Meet the team','Four people, four favourite drinks.',['tiles',O,C,G]],
  [17,'Post','6:00 pm','What customers say','A kind word from the week, shared with permission.',['ask',O,C,G],word('Thank you',84,130,48,G)],
  [19,'Reel','6:00 pm','How we pour a heart','Slow motion, one take. Save it and try it at home.',['cup',G,O,C]],
  [20,'Story','8:00 am','Closed today','Back tomorrow at 8. See you then.',['sun',M,C,G],word('Closed today',32,72,46,C)],
  [22,'Carousel','9:00 am','Coffee to make at home','Three steps, no machine needed.',['tiles',G,O,C]],
  [24,'Story','1:00 pm','Ask us anything','Questions in, answers all afternoon.',['ask',G,O,C],word('Ask us',96,132,56,G)],
  [26,'Reel','6:00 pm','A Friday in 15 seconds','Opening to closing, sped up.',['mug',M,O,C]],
  [27,'Post','10:00 am','Bring a friend','Two for one on filter coffee until noon.',['tiles',M,O,C]]
];
let kind = 'All', open = 12;
const swatch = k => `<i style="background:${KIND[k].fill}"></i>`;
$('kinds').innerHTML = ['All', ...Object.keys(KIND)].map(k => `<button type="button" data-k="${k}">${k == 'All' ? '' : swatch(k)}${k}</button>`).join('');
$('cal').innerHTML = Array.from({length: 28}, (_, i) => {
  const p = POSTS.find(p => p[0] == i + 1);
  return p ? `<button type="button" data-d="${i + 1}" aria-label="Day ${i + 1}, ${p[1]}: ${p[3]}" style="--fill:${KIND[p[1]].fill};--ink:${KIND[p[1]].ink}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${KIND[p[1]].icon}</svg></button>` : `<span>${i + 1}</span>`;
}).join('');
function show() {
  for (const b of $('kinds').children) b.setAttribute('aria-pressed', b.dataset.k == kind);
  for (const b of $('cal').querySelectorAll('button')) {
    b.setAttribute('aria-pressed', b.dataset.d == open);
    b.classList.toggle('off', kind != 'All' && POSTS.find(p => p[0] == b.dataset.d)[1] != kind);
  }
  const [d, k, time, title, text, [art, ...cols], extra = ''] = POSTS.find(p => p[0] == open);
  const day = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][(d - 1) % 7];
  $('post').innerHTML = `<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[art](...cols)}${extra}</svg><div><small>${k}, ${day} at ${time}</small><h3>${title}</h3><p>${text}</p></div>`;
  if (!still && show.ready) $('post').firstChild.animate([{clipPath: 'circle(0 at 0 100%)'}, {clipPath: 'circle(150% at 0 100%)'}], {duration: 650, easing: 'cubic-bezier(.6,0,.2,1)'});
  show.ready = true;
}
$('kinds').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  kind = b.dataset.k;
  if (kind != 'All' && POSTS.find(p => p[0] == open)[1] != kind) open = POSTS.find(p => p[1] == kind)[0];
  show();
});
$('cal').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  open = +b.dataset.d;
  if (b.classList.contains('off')) kind = 'All';
  show();
});
show();

/* ---- Contact ---- */
const ways = [
  ['Email', CONTACT.email, 'mailto:' + CONTACT.email],
  ['WhatsApp', CONTACT.whatsapp && '+' + CONTACT.whatsapp, 'https://wa.me/' + CONTACT.whatsapp],
  ['Instagram', CONTACT.instagram && '@' + CONTACT.instagram, 'https://instagram.com/' + CONTACT.instagram]
];
$('ways').innerHTML = ways.map(([n, v, u]) => `<div><dt>${n}</dt><dd>${v ? `<a href="${u}">${v}</a>` : 'To be added'}</dd></div>`).join('');
if (!CONTACT.whatsapp && !CONTACT.email) $('f-send').textContent = 'Copy message';
$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const text = `Hi Dicta, I’m ${$('f-name').value} from ${$('f-biz').value}.\nWhat I need: ${$('f-need').value}.\n${$('f-msg').value}`.trim();
  const url = CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`
    : CONTACT.email ? `mailto:${CONTACT.email}?subject=${encodeURIComponent('New enquiry')}&body=${encodeURIComponent(text)}` : '';
  if (url) {
    const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.click();
    $('f-status').textContent = 'Your message is ready to send in the window that opened.';
    return;
  }
  let copied = true;
  try { await navigator.clipboard.writeText(text); } catch { copied = false; }
  $('f-status').textContent = (copied ? 'Message copied. ' : 'Your message could not be copied. ') + 'Nothing was sent, because Dicta’s contact details are not on this page yet.';
});

/* ---- Logo letters as separate shapes, so they can rise one by one ---- */
const LETTER = {
  d: 'M190 -380C215.48 -380 239.79 -374.98 262 -365.88V-522C262 -587.17 314.83 -640 380 -640V0H190C85.06 0 0 -85.06 0 -190C0 -294.94 85.06 -380 190 -380ZM190 -262C150.23 -262 118 -229.77 118 -190C118 -150.23 150.23 -118 190 -118C229.77 -118 262 -150.23 262 -190C262 -229.77 229.77 -262 190 -262Z',
  i: 'M406 -380H524V0H406Z',
  c: 'M740 -380C802.16 -380 857.35 -350.15 892.01 -304.01L797.6 -233.2C784.47 -250.69 763.56 -262 740 -262C700.23 -262 668 -229.77 668 -190C668 -150.23 700.23 -118 740 -118C763.56 -118 784.47 -129.31 797.6 -146.8L892.01 -75.99C857.35 -29.85 802.16 0 740 0C635.06 0 550 -85.06 550 -190C550 -294.94 635.06 -380 740 -380Z',
  t: 'M910 -540H1028V-380H1146V-262H1028V-190C1028 -150.23 1060.23 -118 1100 -118H1146V0H1100C995.06 0 910 -85.06 910 -190Z',
  a: 'M1360 -380H1550V0H1360C1255.06 0 1170 -85.06 1170 -190C1170 -294.94 1255.06 -380 1360 -380ZM1360 -262C1320.23 -262 1288 -229.77 1288 -190C1288 -150.23 1320.23 -118 1360 -118C1399.77 -118 1432 -150.23 1432 -190C1432 -229.77 1399.77 -262 1360 -262Z'
};
const LEAF = 'M465 -640C501.45 -640 531 -610.45 531 -574C531 -537.55 501.45 -508 465 -508H399V-574C399 -610.45 428.55 -640 465 -640Z';
for (const svg of document.querySelectorAll('[data-letters]'))
  svg.innerHTML = Object.values(LETTER).map((d, i) => `<path class="l" style="--i:${i}" fill="${C}" fill-rule="evenodd" d="${d}"/>`).join('') + `<path class="leaf" fill="${O}" d="${LEAF}"/>`;

/* ---- Service card artwork ---- */
const leaf = (x, y, s, f, extra = '') => `<path ${extra} fill="${f}" d="M${x} ${y + s / 2}a${s / 2} ${s / 2} 0 1 1 ${s / 2} ${s / 2}h${-s / 2}z"/>`;
const SCENE = {
  plan: () => Array.from({length: 16}, (_, i) => leaf(38 + i % 4 * 84, 38 + (i >> 2) * 84, 72, [G, C, G, M, C, G, M, G][(i * 3 + (i >> 2)) % 8], `class="a-leaf" style="--i:${i % 4 + (i >> 2)}"`)).join(''),
  design: () => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const x = 32 + i % 3 * 112, y = 32 + (i / 3 | 0) * 112; return `<g class="a-turn" style="--i:${i}"><path fill="${[G, O, M][i % 3]}" d="M${x} ${y}h112v112h-112z"/><path fill="${[C, G, '#B9D8C6'][i % 3]}" d="M${x} ${y}h112a112 112 0 0 1 -112 112z"/></g>`; }).join(''),
  reel: () => `<circle cx="200" cy="190" r="150" fill="${G}"/><circle class="a-spin" cx="200" cy="190" r="128" fill="none" stroke="${C}" stroke-width="14" stroke-dasharray="40.2 40.2"/><g class="a-beat"><circle cx="200" cy="190" r="84" fill="${O}"/><path fill="${G}" d="M176 146v88l72-44z"/></g><path fill="${G}" d="M50 362h300v12H50z"/><path class="a-play" fill="${C}" d="M50 362h300v12H50z"/>`,
  ads: () => [0, 1, 2].map(i => `<circle class="a-ring" style="--i:${i}" cx="200" cy="200" r="${170 - i * 8}" fill="none" stroke="${G}" stroke-width="14"/>`).join('') + `<g class="a-beat"><rect x="96" y="152" width="208" height="96" rx="48" fill="${G}"/><path fill="${G}" d="M96 200h48v48H96z"/><rect x="136" y="192" width="128" height="16" rx="8" fill="${C}"/></g><path class="a-tap" fill="${C}" stroke="${G}" stroke-width="10" stroke-linejoin="round" d="M250 224l84 34-36 16-16 38z"/>`,
  camera: () => `<path fill="${G}" d="M130 92l22-34a20 20 0 0 1 17-9h62a20 20 0 0 1 17 9l22 34z"/><rect x="24" y="88" width="352" height="250" rx="44" fill="${G}"/><path fill="${G}" d="M24 250h60v88H24z"/><circle cx="200" cy="213" r="100" fill="${C}"/><circle cx="200" cy="213" r="84" fill="${M}"/><circle class="a-iris" cx="200" cy="213" r="60" fill="${G}"/><g class="a-turn" style="--i:0">${leaf(172, 185, 56, O)}</g><circle class="a-beat" cx="332" cy="128" r="14" fill="${O}"/>`,
  web: () => `<defs><clipPath id="pg"><path d="M20 108h360v232H20z"/></clipPath></defs><path fill="${G}" d="M20 92a36 36 0 0 1 36-36h288a36 36 0 0 1 36 36v248H20z"/><circle cx="56" cy="82" r="8" fill="${O}"/><circle cx="82" cy="82" r="8" fill="${C}"/><circle cx="108" cy="82" r="8" fill="#B9D8C6"/><g clip-path="url(#pg)"><path fill="${C}" d="M20 108h360v232H20z"/><g class="a-slide"><path fill="${O}" d="M36 124h328v120H36z"/><rect x="56" y="150" width="150" height="18" rx="9" fill="${G}"/><rect x="56" y="180" width="100" height="18" rx="9" fill="${G}"/>${leaf(276, 150, 68, C)}<path fill="${G}" d="M36 260h156v120H36z"/><path fill="#B9D8C6" d="M208 260h156v120H208z"/>${leaf(82, 288, 64, O)}${leaf(254, 288, 64, G)}<path fill="${M}" d="M36 396h328v140H36z"/><rect x="120" y="446" width="160" height="40" rx="20" fill="${O}"/></g></g>`,
  fans: () => `<rect x="104" y="20" width="192" height="360" rx="36" fill="${G}"/><rect x="116" y="32" width="168" height="336" rx="26" fill="${C}"/><circle cx="200" cy="170" r="42" fill="${M}"/><path fill="${M}" d="M126 368v-50a74 74 0 0 1 148 0v50z"/><circle class="a-beat" cx="200" cy="170" r="54" fill="none" stroke="${O}" stroke-width="8"/>${[[300, 190], [40, 210], [318, 90], [58, 110], [286, 270]].map(([x, y], i) => `<g class="a-rise" style="--i:${i}"><path fill="${i % 2 ? C : G}" d="M${x + 28} ${y + 52}c-44-26-34-52-14-52 8 0 12 5 14 10 2-5 6-10 14-10 20 0 30 26-14 52z"/></g>`).join('')}`,
  ai: () => { const star = (x, y, q, f) => `<path fill="${f}" d="M${x} ${y - q}a${q} ${q} 0 0 0 ${q} ${q}a${q} ${q} 0 0 0 ${-q} ${q}a${q} ${q} 0 0 0 ${-q} ${-q}a${q} ${q} 0 0 0 ${q} ${-q}z"/>`; return `<g class="a-spin">${Array.from({length: 12}, (_, i) => `<circle cx="${200 + 168 * Math.cos(i * Math.PI / 6)}" cy="${200 + 168 * Math.sin(i * Math.PI / 6)}" r="${i % 3 ? 8 : 18}" fill="${i % 3 ? M : G}"/>`).join('')}</g><g class="a-beat">${star(200, 200, 124, G)}</g><g class="a-turn" style="--i:0">${star(200, 200, 58, O)}</g><g class="a-beat" style="animation-delay:-.9s">${star(300, 104, 40, C)}</g>`; }
};
document.querySelectorAll('.stack li').forEach((li, i) => {
  li.style.setProperty('--n', i);
  const svg = li.querySelector('svg'); svg.innerHTML = SCENE[svg.dataset.art]();
});

/* ---- Opening: the dot drops, splashes green, grows into the d, opens into the
        full name, then we fly through the hole in the d into the site ---- */
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pr = (t, a, d) => cl((t - a) / d), mix = (a, b, k) => a + (b - a) * k;
const hero = $('top');
function opening() {
  const cv = $('unfold'), x = cv.getContext('2d'), box = $('opening'), glass = $('glass');
  const L = {}; for (const k in LETTER) L[k] = new Path2D(LETTER[k]);
  const out = k => 1 - (1 - k) ** 3, io = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2, back = (k, s) => 1 + (s + 1) * (k - 1) ** 3 + s * (k - 1) ** 2;
  const spr = (t, w, d) => t <= 0 ? 0 : 1 - Math.exp(-d * t) * Math.cos(w * t), ring = (t, w, d) => t <= 0 ? 0 : Math.exp(-d * t) * Math.sin(w * t);
  const HIT = .42, JUMP = 1.95, LAND = 2.5, ZOOM = 2.95, FLY = .95, SPEED = 1.12;
  let W, H, S, r;
  const size = () => {
    r = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * r; cv.height = H * r; S = Math.min(W * (W < 700 ? .8 : .6) / 1550, H * .5 / 640);
  };
  const dot = (px, py, q, tail = 0, sx = 1, sy = 1) => {
    x.save(); x.translate(px, py); x.scale(sx, sy); x.beginPath(); x.roundRect(-q, -q, 2 * q, 2 * q, [q, q, q, q * (1 - tail)]); x.fillStyle = O; x.fill(); x.restore();
  };
  const hop = q => { const k = cl((q - JUMP) / (LAND - JUMP)); return [mix(190, 465, k), mix(-190, -574, k) - 1389 * k * (1 - k)]; };
  const draw = t => {
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over';
    x.fillStyle = C; x.fillRect(0, 0, cv.width, cv.height);
    const m = io(pr(t, 1.72, .72)), z = pr(t, ZOOM, FLY);
    // the camera: scale grows evenly to the eye, and the hole in the d drifts to the middle
    const dip = 1 - .07 * Math.sin(pr(t, ZOOM - .25, .5) * Math.PI);
    const sc = S * r * dip * Math.exp(Math.log(Math.hypot(W, H) * .62 / (72 * S)) * z ** 2.1);
    const hx = mix(cv.width / 2, cv.width / 2 - 585 * S * r, m), hy = cv.height / 2 + 130 * S * r, pull = io(cl(z * 1.25));
    const ox = mix(hx, cv.width / 2, pull) - 190 * sc, oy = mix(hy, cv.height / 2, pull) + 190 * sc;
    // green splash from where the dot lands
    const f = pr(t, HIT, .5);
    if (f > 0) { x.fillStyle = G; x.beginPath(); x.arc(hx, hy, f >= 1 ? 9e4 : Math.hypot(cv.width, cv.height) * out(f), 0, 7); x.fill(); }
    x.setTransform(sc, 0, 0, sc, ox, oy);
    const sq = pr(t, JUMP - .22, .22), anti = t < JUMP ? Math.sin(sq * Math.PI / 2) : 0;
    x.save(); x.beginPath(); x.rect(393, -1020, 4000, 1200); x.clip(); x.fillStyle = C;
    for (const [k, lag] of [['a', 0], ['t', .03], ['c', .06], ['i', .09]]) {
      const u = pr(t, 1.92 + lag, .72); if (u <= 0) continue;
      x.save(); x.translate(-1180 * (1 - back(u, .9)), 0);
      if (k == 'i') { const w = ring(t - LAND, 22, 8); x.translate(465, 0); x.scale(1 + .12 * w, 1 - .2 * w); x.translate(-465, 0); }
      x.fill(L[k], 'evenodd'); x.restore();
    }
    x.restore();
    const b = spr(t - .55, 15, 8), br = 190 * b;
    if (b > 0) {
      const k = out(pr(t, .78, .22)), h = mix(190, 640, spr(t - .86, 14, 7.5)), push = ring(t - JUMP, 20, 9);
      x.save(); x.translate(190, 0); x.scale(1 + .05 * anti - .03 * push, 1 - .07 * anti + .05 * push); x.translate(-190, 0); x.fillStyle = C;
      if (t >= JUMP) {
        x.fill(L.d, 'evenodd');
        // cut the hole right through, so the site shows inside the d
        x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(190, -190, 72.5, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over';
      } else {
        x.beginPath(); x.roundRect(190 - br, -190 - br, 2 * br, 2 * br, [br, br, br * (1 - k), br]); x.fill();
        if (h > 191) {
          const l = Math.min(118, h - 190), q = l * .4492, X = 190 + br, Z = X - 118;
          x.beginPath(); x.moveTo(X, -140); x.lineTo(X, -h); x.bezierCurveTo(X - l * .5523, -h, X - l, -(h - q), X - l, -(h - l)); x.lineTo(Z, -(h - l)); x.lineTo(Z, -140); x.closePath(); x.fill();
        }
      }
      x.restore();
    }
    if (t < HIT) { const k = t / HIT, fall = (cv.height * .6 / sc) * (1 - k * k); dot(190, -190 - fall, 72, 0, 1 - .16 * k, 1 + .22 * k); }
    else if (t < JUMP) { const w = ring(t - HIT, 24, 8); dot(190, -190 + 10 * anti + 18 * w, 72, 0, 1 + .12 * anti + .42 * w, 1 - .16 * anti - .42 * w); }
    else if (t < LAND) { const [px, py] = hop(t); dot(px, py, mix(72, 66, pr(t, JUMP, .18))); }
    else {
      const w = ring(t - LAND, 22, 7.5);
      x.save(); x.translate(399, -508); x.rotate(-.1 * ring(t - LAND - .04, 17, 5)); x.scale(1 + .22 * w, 1 - .26 * w); x.translate(-399, 508);
      dot(465, -574, 66, cl(spr(t - LAND, 20, 9))); x.restore();
    }
    glass.style.transform = `scale(${1.45 - .45 * out(pr(t, ZOOM, FLY + .5))})`;
  };
  size(); draw(0); box.classList.add('live'); addEventListener('resize', size);
  let t0, jump = 0, ended = false;
  const skip = () => { jump ||= 1; };
  const end = () => {
    ended = true; box.classList.add('done'); hero.classList.add('in');
    removeEventListener('resize', size); for (const e of ['wheel', 'touchmove', 'keydown']) removeEventListener(e, skip);
  };
  box.addEventListener('click', skip);
  for (const e of ['wheel', 'touchmove', 'keydown']) addEventListener(e, skip, {passive: true});
  const tick = now => {
    if (jump == 1) { jump = 2; if ((now - t0) / 1000 * SPEED < ZOOM) t0 = now - ZOOM / SPEED * 1000; }
    t0 ??= now + 150;
    const t = Math.max(0, (now - t0) / 1000 * SPEED);
    if (!ended) draw(t);
    if (t > ZOOM + FLY * .72) hero.classList.add('in');
    if (t >= ZOOM + FLY && !ended) end();
    if (t < ZOOM + FLY + .5) requestAnimationFrame(tick); else glass.style.transform = '';
  };
  requestAnimationFrame(tick);
}

/* ---- Motion on scroll ---- */
if (!still) {
  // headlines rise word by word
  for (const h of document.querySelectorAll('h1,h2,.stack h3')) {
    h.innerHTML = h.textContent.split(' ').map((w, i) => `<span class="line"><span style="--i:${i}">${w}</span></span>`).join(' ');
    h.classList.add('words');
  }
  [...$('cal').children].forEach((e, i) => e.style.setProperty('--n', i % 7 + (i / 7 | 0) * 2));
  const enter = new IntersectionObserver(es => es.forEach(({target: e, isIntersecting}) => {
    if (!isIntersecting) return;
    enter.unobserve(e); e.classList.add('in');
    if (e.matches('.b.us')) { e.classList.add('typing'); setTimeout(() => e.classList.remove('typing'), 800); }
  }), {rootMargin: '0px 0px -12% 0px', threshold: .05});
  document.querySelectorAll('h2,.cal,.post,.b,.big').forEach(e => enter.observe(e));
  const near = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), {threshold: .12});
  const cards = [...document.querySelectorAll('.stack li')]; cards.forEach(e => near.observe(e));

  const strip = $('ticker'), set = strip.innerHTML; strip.innerHTML = set.repeat(4);
  const phone = document.querySelector('.pic img'), env = document.querySelector('.env img'), intro = document.querySelector('.intro');
  let lastY = scrollY, push = 0, x = 0, before = performance.now();
  const seen = r => r.bottom > 0 && r.top < innerHeight;
  const frame = now => {
    const dt = Math.min(.05, (now - before) / 1000), y = scrollY, vh = innerHeight; before = now;
    push += ((y - lastY) - push) * .12; 
    if (y != lastY || !frame.ready) {
      // the hero shrinks into the leaf shape from the logo
      const h = hero.getBoundingClientRect(), p = cl(-h.top / h.height);
      if (h.bottom > 0) {
        const q = Math.min(1, p * 1.6);
        hero.style.clipPath = p > 0 ? `inset(0 ${q * 5}% ${q * 3}% ${q * 5}% round 0 0 ${q * 120}px 0)` : '';
        intro.style.transform = p > 0 ? `translateY(${-p * 90}px)` : '';
      }
      // cards tuck back as the next one covers them
      const tops = cards.map(c => c.offsetTop), rects = cards.map(c => c.getBoundingClientRect());
      cards.forEach((c, i) => {
        const nx = rects[i + 1]; if (!nx) return;
        const k = cl(1 - (nx.top - rects[i].top) / c.offsetHeight); c.style.transform = k > 0 ? `scale(${1 - k * .06})` : '';
      });
      const a = phone.parentElement.getBoundingClientRect();
      if (seen(a)) phone.style.transform = `scale(${1.22 - .22 * cl((vh - a.top) / vh)})`;
      const b = env.parentElement.getBoundingClientRect();
      if (seen(b)) { const k = cl((vh - b.top) / (vh * .95)); env.style.transform = `translateY(${(1 - k) * 34}%) rotate(${(1 - k) * 16}deg) scale(${1.08 + .1 * (1 - k)})`; }
      frame.ready = true; lastY = y;
    }
    const s = strip.parentElement.getBoundingClientRect();
    if (seen(s)) {
      const w = strip.scrollWidth / 4; x = ((x - dt * 90 - push * .9) % w + w) % w;
      strip.style.transform = `translateX(${x - w}px) skewX(${cl(-push * .25, -10, 10)}deg)`;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  // buttons lean toward the mouse
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) for (const b of document.querySelectorAll('.btn')) {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .22}px ${(e.clientY - r.top - r.height / 2) * .3}px`; });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  }
  if (location.hash.length > 1 || scrollY > 50) { $('opening').classList.add('done'); hero.classList.add('in'); }
  else opening();
}

/* ---- Fluted glass, drawn live. The photo behind it shows if WebGL is missing. ---- */
const MASK = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAFoAoADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD4yooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoopcUAJRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUoFLQNITFLSgUoFTctRG4oxUm2jb7UXK9myPFFSbaQrRcTgR4oxTiKSnchxG0UpFJTJCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAClFJTqBpBTgKFFSKuahs2hC4irmpUjJ7VJDFkjitG2tC3asZ1VE9XC4GVV6Iz1gJ7U77OfSt2KxyOlTfYOOlcrxaR7tPIJyV7HNNAR2qJ4iO1dLLYf7NUrizI7VcMSmcuJyWdNbGGy4phFX54Cp6VVdMV1Rnc8Gth3B2ZXIpCKkIphrRM4pRG0UppKozCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoopcUAJRTqKVx2G0U6ii4WG0UuKMUwsJRRRQIKKKKACiiigAoopQKADFGKXFOApXFcbijFPC0u2lcXMR4oxUm2jbRcXMR4pMVIVppFO47jKKcRSEUyhKKKKACiiigAooooAUU4Ckpyiky4oeoqxBHkioolya07KHcRxXPUnZHrYLDupJInsrbJHFb1lZ8DimadbdOK3bWAADivExOJP1LI8mVk2iGG0GOlTfZRjpV1IwO1P2V5jrO59xTy6CWxlSWgI6VQu7IYPFdE0YqvPCCDxWlOu0zjxeVQnHY4u+tMZ4rGuYtpPFdrf23B4rnNQt8E8V7WFxFz8zzzKfZttIwHXBqNhVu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'; // blurred figures: red = near, green = far
const FRAG = `precision highp float;
uniform vec2 R, P; uniform float T, D; uniform sampler2D S;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 ramp(float v){
  vec3 a=lin(vec3(.008,.043,.031)),b=lin(vec3(.024,.149,.114)),c=lin(vec3(.047,.294,.224)),d=lin(vec3(.082,.478,.357)),e=lin(vec3(.247,.702,.529));
  return v<.25?mix(a,b,clamp(v/.25,0.,1.)):v<.5?mix(b,c,(v-.25)/.25):v<.78?mix(c,d,(v-.5)/.28):mix(d,e,clamp((v-.78)/.27,0.,1.));}
void main(){
  float as=R.x/R.y, sa=1.7715;
  vec2 k=as>sa?vec2(1.,sa/as):vec2(as/sa,1.);                 // cover the scene
  vec2 o=(1.-k)*vec2(mix(.36,.5,step(.8,as)),.4);
  float rw=max(12.*D,R.x/84.), px=gl_FragCoord.x, t=fract(px/rw)-.5, c=(floor(px/rw)+.5)*rw;
  float sx=c+sign(t)*pow(abs(t)*2.,1.7)*rw*1.9;               // each rib bends a wider slice
  vec2 q=vec2(sx/R.x,1.-gl_FragCoord.y/R.y)*k+o;
  float v=.5+.3*cos((q.x-.42+.05*sin(T*.21))*3.1)*(1.-.35*q.y)-.42*q.y*q.y+.05*sin(q.x*19.+T*.35);
  vec2 gp=vec2(.80+.05*sin(T*.17),.62+.05*cos(T*.23)); gp=mix(gp,P,.45);
  vec2 g2=(q-gp)/vec2(.33,.6); float g=exp(-dot(g2,g2)*1.7);
  vec3 col=ramp(v)*(1.-g)+lin(vec3(1.,.478,.278))*g+lin(vec3(1.,.824,.659))*.35*pow(g,5.);
  float drift=(P.x-.6);
  float n=texture2D(S,q+vec2(.022*sin(T*.19)-.03*drift,.006*sin(T*.4))).r;
  float f=texture2D(S,q+vec2(-.03*sin(T*.13+1.)-.012*drift,.004*sin(T*.33))).g;
  float m=max(n,f*.92); col=mix(col,lin(vec3(.008,.078,.063))*(1.+.8*g),m);
  float sh=1.+.42*exp(-pow((t+.2)/.13,2.))-.55*exp(-pow((abs(t)-.5)/.075,2.))-.12*exp(-pow((t-.25)/.15,2.));
  col*=sh;
  float u=(px/R.x*k.x+o.x-.168)/.1765, near=(fract(u+.5)-.5)*.1765/k.x*R.x/rw;  // dark joints between panels
  col=col*(1.-.72*exp(-pow(near/.55,4.)));
  float r=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
  gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+r*.02,1.);
}`;
const cvs = $('glass'), gl = cvs.getContext('webgl', {antialias: false, alpha: false});
const fig = new Image();
fig.onload = () => {
  if (!gl) return;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pg = gl.createProgram();
  gl.attachShader(pg, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pg);
  if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pg)); return; }
  gl.useProgram(pg);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pg, 0, 'p');
  gl.vertexAttribPointer(gl.getAttribLocation(pg, 'p'), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, fig);
  for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
  const U = n => gl.getUniformLocation(pg, n), uR = U('R'), uP = U('P'), uT = U('T'), uD = U('D');
  let dpr = 1, want = [.8, .62], at = [.8, .62], run = false, clock = 0, last = 0;
  const paint = () => {
    gl.uniform2f(uR, cvs.width, cvs.height); gl.uniform2f(uP, at[0], at[1]); gl.uniform1f(uT, clock); gl.uniform1f(uD, dpr);
    gl.drawArrays(gl.TRIANGLES, 0, 3); cvs.classList.add('on');
  };
  const fit = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    cvs.width = cvs.clientWidth * dpr; cvs.height = cvs.clientHeight * dpr;
    gl.viewport(0, 0, cvs.width, cvs.height); paint();
  };
  const loop = now => {
    if (!run) return;
    clock += Math.min(.05, (now - last) / 1000); last = now;
    for (const i of [0, 1]) at[i] += (want[i] - at[i]) * .03;
    paint(); requestAnimationFrame(loop);
  };
  cvs.addEventListener('webglcontextlost', () => { run = false; cvs.classList.remove('on'); });
  const sizes = new ResizeObserver(fit); sizes.observe(cvs);
  if (still) return;
  cvs.parentElement.addEventListener('pointermove', e => {
    const b = cvs.getBoundingClientRect(); want = [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height];
  });
  cvs.parentElement.addEventListener('pointerleave', () => { want = [.8, .62]; });
  const seen = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !run) { run = true; last = performance.now(); requestAnimationFrame(loop); }
    else if (!e.isIntersecting) run = false;
  });
  seen.observe(cvs);
};
fig.src = MASK;
}
