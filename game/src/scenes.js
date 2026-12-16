// The Clockwork Conservatory — six hand-drawn vector scenes.
// Every scene is painted twice from the same code: once plain, once with
// `alt` set, which flips exactly the differences listed for that level.
// Panel space is 640 x 480. Nothing here loads an image: every leaf, wave
// and lantern is a path, so the two panels can never drift apart.

export const W = 640;
export const H = 480;

export const LEVELS = [
  {
    id: 'conservatory',
    name: 'I · The Glass Conservatory',
    place: 'Morning under the dome',
    timeLimit: 240,
    diffs: [
      { x: 320, y: 92, r: 34, label: 'The dome clock tells a different hour' },
      { x: 112, y: 150, r: 30, label: 'A hanging lantern changed its glow' },
      { x: 492, y: 176, r: 30, label: 'One butterfly has wandered off' },
      { x: 168, y: 356, r: 42, label: 'The rose bed bloomed another colour' },
      { x: 452, y: 392, r: 34, label: 'The watering can was repainted' },
      { x: 258, y: 404, r: 34, label: 'The book on the bench has a new cover' },
      { x: 320, y: 292, r: 38, label: 'The fountain throws its jet higher' },
    ],
  },
  {
    id: 'harbor',
    name: 'II · Harbor at First Light',
    place: 'Dawn over the quay',
    timeLimit: 240,
    diffs: [
      { x: 520, y: 196, r: 36, label: 'The lighthouse band changed colour' },
      { x: 196, y: 252, r: 40, label: 'A patch appeared on the sail' },
      { x: 356, y: 96, r: 32, label: 'A gull is missing from the sky' },
      { x: 452, y: 372, r: 32, label: 'The buoy was repainted' },
      { x: 104, y: 300, r: 34, label: 'The little boat flies a different flag' },
      { x: 520, y: 116, r: 30, label: 'The lamp room went dark' },
      { x: 286, y: 404, r: 40, label: 'A crate joined the stack on the quay' },
      { x: 424, y: 350, r: 38, label: 'The rowboat lost an oar' },
    ],
  },
  {
    id: 'cabin',
    name: 'III · The Alpine Cabin',
    place: 'Blue hour, first snow',
    timeLimit: 270,
    diffs: [
      { x: 540, y: 78, r: 36, label: 'The moon changed its phase' },
      { x: 470, y: 356, r: 40, label: 'The snowman swapped his scarf' },
      { x: 346, y: 116, r: 48, label: 'A puff of chimney smoke is gone' },
      { x: 368, y: 300, r: 34, label: 'A cabin window went dark' },
      { x: 116, y: 330, r: 44, label: 'The pine lost its ornaments' },
      { x: 168, y: 424, r: 40, label: 'The sled was repainted' },
      { x: 392, y: 70, r: 30, label: 'The brightest star vanished' },
      { x: 320, y: 264, r: 42, label: 'Icicles grew along the eaves' },
    ],
  },
  {
    id: 'market',
    name: 'IV · The Night Market',
    place: 'Lanterns, fruit and gossip',
    timeLimit: 270,
    diffs: [
      { x: 150, y: 214, r: 48, label: 'The striped awning changed its stripes' },
      { x: 210, y: 146, r: 32, label: 'A lantern is missing from the string' },
      { x: 150, y: 316, r: 44, label: 'The fruit stall sells something else' },
      { x: 492, y: 272, r: 36, label: 'The hanging sign shows another mark' },
      { x: 360, y: 412, r: 38, label: 'The market cat moved its tail' },
      { x: 492, y: 330, r: 44, label: 'A jar vanished from the shelf' },
      { x: 52, y: 78, r: 32, label: 'One string light changed colour' },
      { x: 556, y: 404, r: 38, label: 'The parasol was repainted' },
      { x: 304, y: 238, r: 34, label: 'The poster shows a different moon' },
    ],
  },
  {
    id: 'observatory',
    name: 'V · The Observatory Hill',
    place: 'Charts, owls and comets',
    timeLimit: 300,
    diffs: [
      { x: 150, y: 110, r: 40, label: 'A star fell out of the constellation' },
      { x: 470, y: 84, r: 44, label: 'The comet grew a longer tail' },
      { x: 398, y: 208, r: 44, label: 'The telescope swung to a new target' },
      { x: 112, y: 330, r: 36, label: 'The owl closed its eyes' },
      { x: 228, y: 404, r: 32, label: 'A path lantern changed its glow' },
      { x: 330, y: 224, r: 36, label: 'The dome slit opened wider' },
      { x: 556, y: 176, r: 36, label: 'The ringed planet lost its ring' },
      { x: 492, y: 392, r: 40, label: 'The star chart shows another phase' },
      { x: 392, y: 424, r: 36, label: 'The fireflies thinned out' },
    ],
  },
  {
    id: 'reef',
    name: 'VI · The Coral Reef',
    place: 'Where the turtle keeps treasure',
    timeLimit: 300,
    diffs: [
      { x: 150, y: 140, r: 40, label: 'One fish in the school changed colour' },
      { x: 430, y: 196, r: 48, label: 'The turtle gained a spot' },
      { x: 320, y: 404, r: 48, label: 'The treasure chest opened' },
      { x: 104, y: 424, r: 34, label: 'A starfish wandered away' },
      { x: 540, y: 300, r: 36, label: 'Bubbles rose from the vent' },
      { x: 216, y: 394, r: 46, label: 'The coral grew a new branch' },
      { x: 492, y: 424, r: 40, label: 'The anemone changed colour' },
      { x: 556, y: 120, r: 34, label: 'The seahorse turned to face you' },
      { x: 258, y: 250, r: 36, label: 'The clownfish lost a stripe' },
      { x: 84, y: 250, r: 36, label: 'The clam opened on its pearl' },
    ],
  },
];

// ---- tiny painting kit -------------------------------------------------
function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  return g;
}
function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
function circ(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
function ell(c, x, y, rx, ry, col, rot = 0) {
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill();
}
function poly(c, pts, col) {
  c.fillStyle = col; c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}
function line(c, x0, y0, x1, y1, col, w = 2) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
}
function arcStroke(c, x, y, r, a0, a1, col, w = 2) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke();
}
function rrect(c, x, y, w, h, r, col) {
  c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
// Deterministic scatter so both panels share every speck.
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function speckles(c, seed, n, x, y, w, h, col, rMax = 2.2) {
  const rnd = rng(seed);
  for (let i = 0; i < n; i++) circ(c, x + rnd() * w, y + rnd() * h, 0.6 + rnd() * rMax, col);
}
function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
function leaf(c, x, y, len, ang, col) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.fillStyle = col; c.beginPath();
  c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0);
  c.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0); c.fill();
  line(c, 2, 0, len - 3, 0, 'rgba(0,0,0,0.18)', 1.4);
  c.restore();
}
function flower(c, x, y, r, petal, core) {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ell(c, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.4, petal, a);
  }
  circ(c, x, y, r * 0.42, core);
}
function pine(c, x, y, s, dark, light) {
  rect(c, x - 4 * s, y - 18 * s, 8 * s, 20 * s, '#5a3d26');
  for (let i = 0; i < 4; i++) {
    const wdt = (46 - i * 9) * s, top = y - (34 + i * 30) * s;
    poly(c, [[x - wdt / 2, top + 34 * s], [x + wdt / 2, top + 34 * s], [x, top]], i % 2 ? light : dark);
  }
}
function lantern(c, x, y, r, body, cap = '#3a2c1c') {
  glow(c, x, y, r * 3.4, body.replace(')', ',0.35)').replace('rgb', 'rgba'));
  ell(c, x, y, r * 0.82, r, body);
  arcStroke(c, x, y, r * 0.82, 0, Math.PI * 2, 'rgba(60,30,10,0.35)', 1.4);
  line(c, x, y - r, x, y + r, 'rgba(60,30,10,0.25)', 1.2);
  rect(c, x - r * 0.4, y - r - 5, r * 0.8, 6, cap);
  rect(c, x - r * 0.4, y + r - 1, r * 0.8, 5, cap);
  line(c, x, y + r + 4, x, y + r + 14, '#c94f3d', 2.4);
}
function cat(c, x, y, s, fur, tailUp) {
  ell(c, x, y, 26 * s, 15 * s, fur);                       // body
  circ(c, x + 24 * s, y - 12 * s, 13 * s, fur);            // head
  poly(c, [[x + 14 * s, y - 20 * s], [x + 18 * s, y - 32 * s], [x + 24 * s, y - 21 * s]], fur);
  poly(c, [[x + 26 * s, y - 22 * s], [x + 33 * s, y - 32 * s], [x + 35 * s, y - 19 * s]], fur);
  circ(c, x + 20 * s, y - 13 * s, 2 * s, '#222'); circ(c, x + 29 * s, y - 13 * s, 2 * s, '#222');
  ell(c, x + 25 * s, y - 7 * s, 2.6 * s, 1.8 * s, '#e58aa0');
  c.strokeStyle = fur; c.lineWidth = 6 * s; c.lineCap = 'round'; c.beginPath();
  if (tailUp) { c.moveTo(x - 24 * s, y - 4 * s); c.quadraticCurveTo(x - 42 * s, y - 26 * s, x - 34 * s, y - 44 * s); }
  else { c.moveTo(x - 24 * s, y + 2 * s); c.quadraticCurveTo(x - 46 * s, y + 12 * s, x - 56 * s, y + 2 * s); }
  c.stroke();
  line(c, x - 12 * s, y + 12 * s, x - 12 * s, y + 20 * s, fur, 6 * s);
  line(c, x + 14 * s, y + 12 * s, x + 14 * s, y + 20 * s, fur, 6 * s);
}
function butterfly(c, x, y, s, col, flap) {
  const w = s * (0.75 + 0.25 * Math.sin(flap));
  ell(c, x - w * 0.55, y - s * 0.35, w * 0.62, s * 0.5, col, -0.6);
  ell(c, x + w * 0.55, y - s * 0.35, w * 0.62, s * 0.5, col, 0.6);
  ell(c, x - w * 0.45, y + s * 0.4, w * 0.48, s * 0.38, col, 0.5);
  ell(c, x + w * 0.45, y + s * 0.4, w * 0.48, s * 0.38, col, -0.5);
  ell(c, x, y, s * 0.16, s * 0.62, '#33302e');
  line(c, x, y - s * 0.55, x - s * 0.4, y - s * 0.95, '#33302e', 1.6);
  line(c, x, y - s * 0.55, x + s * 0.4, y - s * 0.95, '#33302e', 1.6);
}

// ---- I · The Glass Conservatory ----------------------------------------
function paintConservatory(c, alt, t) {
  rect(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#bfe6d8'], [0.55, '#e8f3d9'], [1, '#cfe3b4']]));
  // distant garden through the glass
  ell(c, 90, 300, 190, 90, 'rgba(110,170,110,0.5)');
  ell(c, 560, 290, 200, 100, 'rgba(96,158,102,0.5)');
  ell(c, 320, 330, 260, 80, 'rgba(130,185,120,0.45)');
  glow(c, 520, 70, 130, 'rgba(255,236,170,0.8)');
  circ(c, 520, 70, 30, '#fff3c4');
  // dome ribs
  c.strokeStyle = 'rgba(70,110,96,0.75)';
  for (const r of [150, 235, 320, 405]) { c.lineWidth = 3; c.beginPath(); c.arc(320, 470, r, Math.PI, 0); c.stroke(); }
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    line(c, 320 + Math.cos(a) * 150, 470 + Math.sin(a) * 150,
      320 + Math.cos(a) * 405, 470 + Math.sin(a) * 405, 'rgba(70,110,96,0.55)', 2.4);
  }
  rect(c, 0, 428, W, 52, grad(c, 0, 428, 0, 480, [[0, '#a8c48a'], [1, '#7fa463']]));
  speckles(c, 11, 90, 0, 432, W, 44, 'rgba(60,100,50,0.35)', 1.8);
  // stone path
  poly(c, [[272, 480], [368, 480], [342, 372], [298, 372]], '#ddd3b8');
  for (let i = 0; i < 4; i++) line(c, 292 + i * 2, 392 + i * 22, 348 - i * 2, 392 + i * 22, 'rgba(140,125,95,0.6)', 2);
  // clock on the dome
  circ(c, 320, 92, 30, '#fdf8ea'); arcStroke(c, 320, 92, 30, 0, Math.PI * 2, '#6b543a', 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, 320 + Math.sin(a) * 23, 92 - Math.cos(a) * 23, 320 + Math.sin(a) * 27, 92 - Math.cos(a) * 27, '#6b543a', 2);
  }
  const hourA = (alt ? 4.2 : 10.1) / 12 * Math.PI * 2;
  const minA = (alt ? 0.62 : 0.08) * Math.PI * 2;
  line(c, 320, 92, 320 + Math.sin(hourA) * 15, 92 - Math.cos(hourA) * 15, '#3d2f1e', 4);
  line(c, 320, 92, 320 + Math.sin(minA) * 22, 92 - Math.cos(minA) * 22, '#3d2f1e', 2.6);
  circ(c, 320, 92, 3.4, '#c94f3d');
  // hanging lanterns
  for (const [x, y, col] of [[112, 150, alt ? 'rgb(64,190,190)' : 'rgb(255,176,84)'],
    [528, 150, 'rgb(255,150,110)'], [212, 108, 'rgb(255,205,120)'], [428, 108, 'rgb(255,190,140)']]) {
    line(c, x, y - 78, x, y - 22, 'rgba(70,90,80,0.7)', 2);
    lantern(c, x, y, 17, col);
  }
  // monstera + palms at the edges
  for (const [x, flip] of [[52, 1], [588, -1]]) {
    for (let i = 0; i < 7; i++) {
      leaf(c, x, 400, 92 - i * 7, flip * (-0.4 - i * 0.24) + (flip < 0 ? Math.PI : 0),
        i % 2 ? '#2f7d4f' : '#3f9a5f');
    }
    poly(c, [[x - 24, 402], [x + 24, 402], [x + 17, 446], [x - 17, 446]], '#b06a44');
    rect(c, x - 26, 394, 52, 12, '#c47c52');
  }
  // rose beds
  for (const [x, col] of [[168, alt ? '#8a6fd6' : '#e5587a'], [472, '#f2a03d']]) {
    ell(c, x, 372, 74, 30, '#3c7a48');
    ell(c, x - 30, 358, 44, 24, '#478a53'); ell(c, x + 32, 360, 42, 22, '#356e40');
    const rnd = rng(x);
    for (let i = 0; i < 11; i++) flower(c, x - 56 + rnd() * 112, 342 + rnd() * 34, 8 + rnd() * 4, col, '#ffe9a8');
    for (let i = 0; i < 8; i++) leaf(c, x - 60 + rnd() * 120, 378, 20, -0.6 + rnd(), '#2f6b3e');
  }
  // fountain
  ell(c, 320, 372, 86, 20, '#9db8ad'); ell(c, 320, 366, 80, 17, '#bfe0ea');
  ell(c, 320, 364, 58, 11, '#8fcbe0');
  rect(c, 312, 316, 16, 48, '#8aa89c');
  ell(c, 320, 318, 34, 9, '#a9c4b8'); ell(c, 320, 316, 28, 7, '#bfe0ea');
  circ(c, 320, 306, 8, '#8aa89c');
  const jet = alt ? 58 : 34;
  c.strokeStyle = 'rgba(120,195,225,0.9)'; c.lineWidth = 3.4; c.lineCap = 'round';
  for (const dx of [-30, -15, 0, 15, 30]) {
    c.beginPath(); c.moveTo(320, 302);
    c.quadraticCurveTo(320 + dx * 0.7, 302 - jet, 320 + dx * 1.9, 360); c.stroke();
  }
  speckles(c, 23, 26, 258, 352, 124, 16, 'rgba(255,255,255,0.85)', 1.6);
  // bench, book, cat
  rect(c, 196, 398, 118, 10, '#8a5f3c'); rect(c, 196, 376, 118, 8, '#9c6f46');
  rect(c, 204, 384, 8, 42, '#6f4a2c'); rect(c, 298, 384, 8, 42, '#6f4a2c');
  line(c, 196, 390, 314, 390, '#8a5f3c', 5);
  c.save(); c.translate(258, 404); c.rotate(-0.12);
  rrect(c, -20, -13, 40, 26, 3, alt ? '#3d6fb4' : '#c94f3d');
  rect(c, -16, -9, 32, 18, '#fdf6e3'); line(c, 0, -9, 0, 9, '#d8c9a8', 2);
  c.restore();
  cat(c, 128, 436, 0.85, '#e8e2d4', true);
  // watering can
  const can = alt ? '#7a4fa3' : '#2e8b8b';
  rrect(c, 428, 378, 48, 34, 7, can);
  poly(c, [[428, 386], [402, 368], [408, 360], [430, 374]], can);
  ell(c, 404, 362, 8, 5, can, -0.7);
  arcStroke(c, 476, 392, 15, -1.2, 1.2, can, 6);
  arcStroke(c, 452, 378, 17, Math.PI, 0, can, 5);
  speckles(c, 31, 7, 398, 372, 16, 22, 'rgba(120,195,225,0.9)', 1.5);
  // butterflies
  butterfly(c, 212, 232 + Math.sin(t * 1.7) * 5, 17, '#f2a03d', t * 9);
  if (!alt) butterfly(c, 492, 176 + Math.cos(t * 1.4) * 5, 18, '#5b8dd9', t * 8 + 2);
  butterfly(c, 392, 150 + Math.sin(t * 1.2 + 1) * 4, 13, '#e5587a', t * 10);
  // potted herbs along the path
  for (const x of [238, 402]) {
    poly(c, [[x - 15, 446], [x + 15, 446], [x + 11, 468], [x - 11, 468]], '#b06a44');
    for (let i = 0; i < 5; i++) leaf(c, x, 446, 30, -1.9 + i * 0.42, i % 2 ? '#3f9a5f' : '#2f7d4f');
  }
}

// ---- II · Harbor at First Light ----------------------------------------
function paintHarbor(c, alt, t) {
  rect(c, 0, 0, W, 300, grad(c, 0, 0, 0, 300, [[0, '#8fb8dd'], [0.6, '#f6cfa0'], [1, '#ffd9a8']]));
  glow(c, 300, 268, 150, 'rgba(255,190,110,0.75)');
  circ(c, 300, 268, 34, '#fff0c0');
  // clouds
  for (const [x, y, s, col] of [[120, 70, 1, 'rgba(255,240,225,0.9)'], [430, 52, 0.8, 'rgba(255,235,220,0.85)'],
    [250, 118, 0.65, 'rgba(250,225,215,0.8)'], [560, 150, 0.6, 'rgba(255,240,225,0.75)']]) {
    ell(c, x, y, 52 * s, 15 * s, col); ell(c, x - 30 * s, y + 6 * s, 34 * s, 12 * s, col);
    ell(c, x + 34 * s, y + 5 * s, 38 * s, 13 * s, col);
  }
  // gulls
  const gull = (x, y, s) => {
    arcStroke(c, x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95, '#42566b', 2.6);
    arcStroke(c, x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85, '#42566b', 2.6);
  };
  gull(140, 120, 1); gull(196, 88, 0.8); gull(452, 130, 0.9);
  if (!alt) gull(356, 96, 1.05);
  // headland + lighthouse
  poly(c, [[452, 300], [640, 300], [640, 210], [560, 238], [496, 268]], '#5d7a68');
  poly(c, [[496, 268], [560, 238], [640, 210], [640, 232], [566, 258], [510, 282]], '#6d8a74');
  const lx = 520;
  poly(c, [[lx - 21, 252], [lx + 21, 252], [lx + 14, 140], [lx - 14, 140]], '#f4efe2');
  poly(c, [[lx - 18.4, 226], [lx + 18.4, 226], [lx + 16.6, 196], [lx - 16.6, 196]], alt ? '#2e7d8b' : '#c94f3d');
  poly(c, [[lx - 15.4, 168], [lx + 15.4, 168], [lx + 14.6, 148], [lx - 14.6, 148]], '#c94f3d');
  rect(c, lx - 16, 128, 32, 14, '#42566b');
  if (!alt) { glow(c, lx, 116, 44, 'rgba(255,220,130,0.85)'); }
  rect(c, lx - 11, 104, 22, 24, alt ? '#5a6b7a' : '#ffd97a');
  poly(c, [[lx - 15, 104], [lx + 15, 104], [lx, 86]], '#37485a');
  rrect(c, lx - 6, 230, 12, 22, 5, '#37485a');
  circ(c, lx, 182, 5, '#ffd97a');
  // sea
  rect(c, 0, 300, W, 112, grad(c, 0, 300, 0, 412, [[0, '#7fb6c9'], [1, '#3d7d99']]));
  const rnd = rng(7);
  for (let i = 0; i < 46; i++) {
    const y = 308 + rnd() * 96, x = rnd() * 620, len = 14 + rnd() * 34;
    line(c, x, y, x + len, y, i % 3 ? 'rgba(255,255,255,0.35)' : 'rgba(255,214,150,0.55)', 2.2);
  }
  // sun path on water
  for (let i = 0; i < 12; i++) line(c, 268 + rnd() * 64, 306 + i * 9, 292 + rnd() * 64, 306 + i * 9, 'rgba(255,205,130,0.7)', 3);
  // big sailboat
  const bx = 196, by = 330 + Math.sin(t * 0.9) * 2;
  poly(c, [[bx - 62, by], [bx + 66, by], [bx + 44, by + 26], [bx - 40, by + 26]], '#7a4a30');
  rect(c, bx - 62, by - 7, 128, 9, '#96603c');
  line(c, bx, by - 4, bx, by - 118, '#5a3d26', 4.5);
  poly(c, [[bx + 5, by - 114], [bx + 5, by - 12], [bx + 56, by - 12]], '#fdf6e3');
  poly(c, [[bx - 5, by - 104], [bx - 5, by - 12], [bx - 48, by - 12]], '#f6e7c8');
  if (alt) { c.save(); c.translate(bx + 26, by - 52); c.rotate(0.1); rect(c, -11, -11, 22, 22, '#c94f3d'); c.restore(); }
  line(c, bx + 5, by - 60, bx + 38, by - 34, 'rgba(160,130,90,0.5)', 1.6);
  circ(c, bx - 30, by + 12, 5, '#ffd97a'); circ(c, bx, by + 14, 5, '#ffd97a'); circ(c, bx + 30, by + 12, 5, '#ffd97a');
  ell(c, bx, by + 34, 62, 6, 'rgba(255,255,255,0.35)');
  // little boat with flag
  const sx = 104, sy = 330 + Math.cos(t * 1.1) * 2;
  poly(c, [[sx - 38, sy], [sx + 40, sy], [sx + 26, sy + 17], [sx - 24, sy + 17]], '#2e6b7a');
  line(c, sx, sy, sx, sy - 52, '#5a3d26', 3.4);
  poly(c, [[sx + 3, sy - 50], [sx + 3, sy - 6], [sx + 30, sy - 6]], '#fff');
  poly(c, [[sx, sy - 52], [sx + 26, sy - 45], [sx, sy - 38]], alt ? '#2e8b8b' : '#e5587a');
  ell(c, sx, sy + 23, 38, 4.5, 'rgba(255,255,255,0.35)');
  // rowboat + oars
  const rx = 392, ry = 342;
  poly(c, [[rx - 44, ry], [rx + 46, ry], [rx + 30, ry + 18], [rx - 28, ry + 18]], '#96603c');
  rect(c, rx - 44, ry - 5, 90, 7, '#b07a4a');
  line(c, rx - 8, ry - 2, rx - 52, ry + 20, '#7a5a38', 4);
  ell(c, rx - 56, ry + 23, 10, 4, '#7a5a38', 0.5);
  if (!alt) {
    line(c, rx + 10, ry - 2, rx + 54, ry + 20, '#7a5a38', 4);
    ell(c, rx + 58, ry + 23, 10, 4, '#7a5a38', -0.5);
  }
  ell(c, rx, ry + 26, 46, 5, 'rgba(255,255,255,0.3)');
  // buoy
  const buoyCol = alt ? '#f2a03d' : '#c94f3d';
  poly(c, [[452, 348], [470, 386], [434, 386]], buoyCol);
  rect(c, 441, 368, 22, 8, '#fdf6e3');
  circ(c, 452, 344, 6, buoyCol); glow(c, 452, 344, 22, 'rgba(255,200,110,0.6)');
  ell(c, 452, 392, 30, 5, 'rgba(255,255,255,0.4)');
  // quay
  rect(c, 0, 412, W, 68, grad(c, 0, 412, 0, 480, [[0, '#b8a888'], [1, '#94835f']]));
  for (let i = 0; i < 9; i++) line(c, i * 76, 412, i * 76 - 14, 480, 'rgba(90,75,50,0.4)', 2);
  line(c, 0, 444, W, 444, 'rgba(90,75,50,0.35)', 2);
  // crates, barrels, rope, gull on post
  const crate = (x, y, s) => {
    rect(c, x, y, 44 * s, 36 * s, '#b07a4a');
    rect(c, x, y, 44 * s, 6 * s, '#96603c'); rect(c, x, y + 30 * s, 44 * s, 6 * s, '#96603c');
    line(c, x, y, x + 44 * s, y + 36 * s, 'rgba(90,60,30,0.55)', 3);
    line(c, x + 44 * s, y, x, y + 36 * s, 'rgba(90,60,30,0.55)', 3);
  };
  crate(240, 408, 1); crate(288, 408, 1);
  if (alt) crate(264, 372, 1);
  for (const x of [150, 188]) {
    ell(c, x, 416, 17, 6, '#7a5a38'); rect(c, x - 17, 416, 34, 34, '#96603c');
    ell(c, x, 450, 17, 6, '#7a5a38');
    line(c, x - 17, 428, x + 17, 428, '#5a3d26', 3); line(c, x - 17, 440, x + 17, 440, '#5a3d26', 3);
  }
  arcStroke(c, 520, 446, 22, 0, Math.PI * 2, '#c9b083', 5);
  arcStroke(c, 520, 446, 13, 0, Math.PI * 2, '#b89a6c', 5);
  rect(c, 76, 386, 9, 42, '#6f4a2c');
  ell(c, 80, 380, 15, 9, '#f4f6f8'); circ(c, 93, 372, 7, '#f4f6f8');
  poly(c, [[99, 372], [110, 375], [99, 378]], '#f2a03d');
  circ(c, 95, 370, 1.8, '#222'); line(c, 78, 388, 78, 398, '#f2a03d', 2.4);
  // lamp post
  line(c, 596, 412, 596, 330, '#37485a', 5);
  glow(c, 596, 322, 34, 'rgba(255,220,140,0.7)'); circ(c, 596, 322, 9, '#ffe9a8');
  arcStroke(c, 596, 322, 12, Math.PI, 0, '#37485a', 4);
}

// ---- III · The Alpine Cabin --------------------------------------------
function paintCabin(c, alt, t) {
  rect(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#1d2b52'], [0.5, '#3d4f7d'], [0.78, '#8a7a9e'], [1, '#d9c8d8']]));
  const rnd = rng(41);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * W, y = rnd() * 240;
    circ(c, x, y, 0.7 + rnd() * 1.5, `rgba(255,255,255,${0.35 + rnd() * 0.6})`);
  }
  if (!alt) { glow(c, 392, 70, 30, 'rgba(255,255,230,0.8)'); circ(c, 392, 70, 4.6, '#fffbe8');
    line(c, 392, 54, 392, 86, 'rgba(255,255,230,0.7)', 2); line(c, 376, 70, 408, 70, 'rgba(255,255,230,0.7)', 2); }
  // moon
  glow(c, 540, 78, 62, 'rgba(240,240,210,0.5)');
  circ(c, 540, 78, 27, '#f6efce');
  if (alt) circ(c, 528, 70, 23, '#27355e');
  else { circ(c, 532, 70, 5, 'rgba(200,190,150,0.6)'); circ(c, 550, 88, 4, 'rgba(200,190,150,0.6)'); }
  // mountains
  poly(c, [[-20, 330], [130, 150], [280, 330]], '#46557c');
  poly(c, [[104, 182], [130, 150], [158, 184], [142, 176], [130, 188], [118, 174]], '#eef2f8');
  poly(c, [[380, 330], [520, 170], [660, 330]], '#3d4c72');
  poly(c, [[496, 198], [520, 170], [546, 200], [532, 192], [520, 204], [508, 190]], '#e8eef7');
  poly(c, [[150, 340], [320, 205], [490, 340]], '#55648c');
  poly(c, [[292, 238], [320, 205], [350, 240], [334, 230], [320, 244], [306, 228]], '#f2f5fa');
  // snow field
  rect(c, 0, 330, W, 150, grad(c, 0, 330, 0, 480, [[0, '#e8eef7'], [1, '#c3d2e8']]));
  ell(c, 120, 392, 220, 42, 'rgba(255,255,255,0.55)');
  ell(c, 540, 430, 240, 46, 'rgba(255,255,255,0.45)');
  speckles(c, 53, 70, 0, 340, W, 130, 'rgba(255,255,255,0.9)', 1.5);
  // back pines
  for (const [x, s] of [[36, 1.1], [76, 0.85], [566, 1.05], [606, 0.8], [196, 0.7], [452, 0.72]])
    pine(c, x, 356, s, '#24404a', '#2e5258');
  // cabin
  rect(c, 238, 262, 164, 104, '#7a5233');
  for (let i = 0; i < 6; i++) line(c, 238, 278 + i * 16, 402, 278 + i * 16, 'rgba(60,38,20,0.55)', 3);
  poly(c, [[222, 268], [418, 268], [372, 208], [268, 208]], '#5a3d26');
  poly(c, [[222, 268], [418, 268], [406, 252], [234, 252]], '#eef2f8');
  poly(c, [[268, 208], [372, 208], [360, 196], [280, 196]], '#eef2f8');
  // icicles
  const icicles = alt ? 11 : 4;
  for (let i = 0; i < icicles; i++) {
    const x = 240 + i * (160 / Math.max(1, icicles - 1));
    poly(c, [[x - 3.4, 268], [x + 3.4, 268], [x, 268 + 13 + (i % 3) * 5]], 'rgba(205,232,248,0.92)');
  }
  // chimney + smoke
  rect(c, 356, 176, 26, 44, '#8a5a48'); rect(c, 352, 170, 34, 10, '#6f4636');
  const puffs = alt ? 3 : 4;
  for (let i = 0; i < puffs; i++) {
    const px = 369 + i * -14 + Math.sin(t * 0.7 + i) * 3, py = 156 - i * 24, pr = 11 + i * 6;
    ell(c, px, py, pr, pr * 0.72, `rgba(238,242,250,${0.92 - i * 0.16})`);
  }
  // windows + door
  const win = (x, y, lit) => {
    rect(c, x - 17, y - 20, 34, 40, '#4a3421');
    rect(c, x - 13, y - 16, 26, 32, lit ? '#ffd97a' : '#33415e');
    if (lit) glow(c, x, y, 40, 'rgba(255,205,110,0.55)');
    line(c, x, y - 16, x, y + 16, '#4a3421', 3); line(c, x - 13, y, x + 13, y, '#4a3421', 3);
    rect(c, x - 19, y + 20, 38, 6, '#eef2f8');
  };
  win(272, 300, true); win(368, 300, !alt);
  rrect(c, 306, 292, 30, 74, 4, '#5a3d26');
  circ(c, 329, 330, 3.4, '#ffd97a');
  flower(c, 321, 276, 9, '#c94f3d', '#ffd97a'); // wreath flower
  arcStroke(c, 321, 276, 12, 0, Math.PI * 2, '#2f6b3e', 5);
  // wood pile + lantern by door
  for (let r2 = 0; r2 < 3; r2++) for (let i = 0; i < 4 - r2; i++) {
    circ(c, 420 + i * 17 + r2 * 8, 356 - r2 * 15, 8, '#a9764c');
    arcStroke(c, 420 + i * 17 + r2 * 8, 356 - r2 * 15, 4.4, 0, Math.PI * 2, '#7a5233', 1.8);
  }
  line(c, 296, 282, 296, 296, '#37485a', 2.4);
  lantern(c, 296, 308, 10, 'rgb(255,190,100)');
  // decorated pine
  pine(c, 116, 392, 1.55, '#1f4a3a', '#2a5f49');
  if (!alt) {
    const cols = ['#e5587a', '#ffd97a', '#5b8dd9', '#f2a03d'];
    const r3 = rng(97);
    for (let i = 0; i < 16; i++) circ(c, 116 + (r3() - 0.5) * 62, 292 + r3() * 84, 4, cols[i % 4]);
    poly(c, [[116, 246], [121, 258], [134, 258], [124, 266], [128, 279], [116, 271], [104, 279], [108, 266], [98, 258], [111, 258]], '#ffd97a');
  }
  // snowman
  circ(c, 470, 398, 30, '#f7fafd'); circ(c, 470, 352, 21, '#f7fafd'); circ(c, 470, 318, 15, '#f7fafd');
  circ(c, 465, 315, 2.2, '#222'); circ(c, 476, 315, 2.2, '#222');
  poly(c, [[470, 320], [492, 324], [470, 326]], '#f27d2e');
  arcStroke(c, 470, 322, 8, 0.25, Math.PI - 0.25, '#5a6b7a', 2);
  const scarf = alt ? '#2e8b8b' : '#c94f3d';
  rect(c, 452, 330, 36, 10, scarf);
  poly(c, [[482, 338], [494, 338], [490, 372], [480, 366]], scarf);
  line(c, 452, 356, 418, 332, '#6f4a2c', 4); line(c, 488, 356, 520, 336, '#6f4a2c', 4);
  circ(c, 470, 352, 3, '#37485a'); circ(c, 470, 366, 3, '#37485a');
  // sled
  const sled = alt ? '#2e6b9e' : '#c94f3d';
  c.save(); c.translate(168, 424); c.rotate(-0.05);
  for (let i = 0; i < 4; i++) rect(c, -44, -14 + i * 8, 92, 5.5, sled);
  line(c, -48, 22, 52, 22, '#8a5f3c', 4.5);
  arcStroke(c, 52, 14, 9, -Math.PI / 2, Math.PI / 2, '#8a5f3c', 4.5);
  line(c, -34, 8, -34, 22, '#8a5f3c', 4); line(c, 30, 8, 30, 22, '#8a5f3c', 4);
  c.restore();
  // fence + footprints + deer silhouette far right
  for (let i = 0; i < 5; i++) { rect(c, 512 + i * 28, 392, 6, 34, '#6f4a2c'); }
  line(c, 508, 402, 636, 402, '#7a5233', 4); line(c, 508, 416, 636, 416, '#7a5233', 4);
  for (let i = 0; i < 6; i++) ell(c, 300 + i * 16, 452 - i * 9, 6, 3.4, 'rgba(150,170,205,0.7)', 0.5);
  // falling snow
  const r4 = rng(61);
  for (let i = 0; i < 60; i++) {
    const x = (r4() * W + t * 14) % W, y = (r4() * H + t * 26) % H;
    circ(c, x, y, 1.4 + r4() * 1.8, 'rgba(255,255,255,0.75)');
  }
}

// ---- IV · The Night Market ---------------------------------------------
function paintMarket(c, alt, t) {
  rect(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#241b3d'], [0.55, '#3d2b52'], [1, '#5a3a52']]));
  const rnd = rng(71);
  for (let i = 0; i < 60; i++) circ(c, rnd() * W, rnd() * 170, 0.7 + rnd() * 1.3, 'rgba(255,255,255,0.65)');
  glow(c, 576, 58, 46, 'rgba(240,235,200,0.5)'); circ(c, 576, 58, 20, '#f6efce');
  circ(c, 568, 52, 16, '#2c2145');
  // rooftops silhouette
  poly(c, [[0, 210], [90, 150], [180, 210]], '#2c2145');
  poly(c, [[420, 210], [530, 138], [640, 210]], '#2c2145');
  rect(c, 150, 168, 340, 60, '#33264c');
  for (let i = 0; i < 8; i++) rect(c, 172 + i * 40, 182, 16, 22, i % 3 ? '#ffd97a' : '#4a3a66');
  // string lights
  const stringLights = (y0, sag, skipIdx, firstCol) => {
    c.strokeStyle = 'rgba(20,14,30,0.9)'; c.lineWidth = 2.2; c.beginPath();
    c.moveTo(-6, y0); c.quadraticCurveTo(320, y0 + sag * 2, 646, y0); c.stroke();
    const cols = ['rgb(255,176,84)', 'rgb(255,120,130)', 'rgb(120,220,200)', 'rgb(255,220,120)'];
    for (let i = 0; i < 13; i++) {
      if (i === skipIdx) continue;
      const u = i / 12, x = -6 + u * 652;
      const y = y0 + sag * 2 * 2 * u * (1 - u) + 8;
      const col = i === 1 && firstCol ? firstCol : cols[i % 4];
      glow(c, x, y, 15, col.replace(')', ',0.4)').replace('rgb', 'rgba'));
      circ(c, x, y, 4.6, col);
    }
  };
  stringLights(58, 34, -1, alt ? 'rgb(150,110,255)' : null);
  stringLights(118, 26, alt ? 4 : -1, null);
  // ground
  rect(c, 0, 400, W, 80, grad(c, 0, 400, 0, 480, [[0, '#4a3350'], [1, '#33223c']]));
  for (let i = 0; i < 7; i++) ell(c, 50 + i * 92, 438 + (i % 2) * 22, 40, 8, 'rgba(255,200,150,0.10)');
  speckles(c, 83, 60, 0, 404, W, 70, 'rgba(255,220,180,0.16)', 1.6);
  // left stall: awning + fruit
  rect(c, 62, 250, 10, 158, '#5a3d26'); rect(c, 228, 250, 10, 158, '#5a3d26');
  const awnA = alt ? '#2e8b8b' : '#c94f3d';
  for (let i = 0; i < 7; i++) {
    poly(c, [[46 + i * 30, 196], [76 + i * 30, 196], [84 + i * 30, 240], [38 + i * 30, 240]],
      i % 2 ? '#fdf3dd' : awnA);
    arcStroke(c, 61 + i * 30, 240, 15, 0, Math.PI, i % 2 ? '#fdf3dd' : awnA, 7);
  }
  rect(c, 56, 330, 188, 16, '#7a5233');
  rect(c, 66, 346, 168, 58, '#5f4030');
  for (let i = 0; i < 5; i++) line(c, 66, 358 + i * 11, 234, 358 + i * 11, 'rgba(40,26,16,0.5)', 2.4);
  const fruitCols = alt ? ['#8a6fd6', '#7a5cc9', '#9a7fe0'] : ['#f27d2e', '#f2a03d', '#e5583d'];
  for (let crateI = 0; crateI < 3; crateI++) {
    const cx = 92 + crateI * 58;
    poly(c, [[cx - 26, 330], [cx + 26, 330], [cx + 20, 306], [cx - 20, 306]], '#96603c');
    for (let i = 0; i < 7; i++) {
      const fx = cx - 16 + (i % 4) * 11, fy = 308 - Math.floor(i / 4) * 11;
      circ(c, fx, fy, 7.5, fruitCols[i % 3]);
      leaf(c, fx, fy - 7, 8, -1.1, '#3f9a5f');
    }
  }
  // hanging sign (right stall) + poster (middle)
  rect(c, 420, 250, 10, 158, '#5a3d26'); rect(c, 586, 250, 10, 158, '#5a3d26');
  for (let i = 0; i < 6; i++) {
    poly(c, [[406 + i * 34, 196], [440 + i * 34, 196], [448 + i * 34, 238], [398 + i * 34, 238]],
      i % 2 ? '#fdf3dd' : '#3d6fb4');
    arcStroke(c, 423 + i * 34, 238, 17, 0, Math.PI, i % 2 ? '#fdf3dd' : '#3d6fb4', 7);
  }
  line(c, 492, 238, 492, 252, '#2c2145', 3);
  rrect(c, 464, 252, 56, 44, 6, '#fdf3dd');
  if (alt) { flower(c, 492, 274, 13, '#e5587a', '#ffd97a'); }
  else { circ(c, 492, 274, 13, '#f2a03d'); arcStroke(c, 492, 274, 8, 0, Math.PI * 2, '#c97a2e', 2.4); }
  // jars shelf
  rect(c, 424, 338, 168, 12, '#7a5233'); rect(c, 434, 350, 148, 54, '#5f4030');
  const jarCols = ['#e5587a', '#f2a03d', '#5b8dd9', '#3f9a5f', '#8a6fd6'];
  for (let i = 0; i < 5; i++) {
    if (alt && i === 2) continue;
    const jx = 452 + i * 30;
    rrect(c, jx - 11, 306, 22, 32, 5, jarCols[i]);
    rect(c, jx - 8, 300, 16, 8, '#c9b083');
    ell(c, jx - 4, 316, 3.4, 8, 'rgba(255,255,255,0.45)');
  }
  for (let i = 0; i < 4; i++) { circ(c, 458 + i * 36, 378, 11, jarCols[(i + 2) % 5]); rect(c, 450 + i * 36, 364, 16, 7, '#c9b083'); }
  // middle: poster board + lantern pole
  rect(c, 300, 268, 9, 140, '#4a3421');
  rrect(c, 266, 206, 76, 92, 5, '#fdf3dd');
  rect(c, 266, 206, 76, 92, 'rgba(0,0,0,0)');
  circ(c, 304, 238, 17, alt ? '#f6efce' : '#ffd97a');
  if (alt) circ(c, 296, 232, 14, '#fdf3dd');
  for (let i = 0; i < 4; i++) rect(c, 280, 264 + i * 8, 48 - i * 7, 3.6, '#8a7a66');
  lantern(c, 304, 158, 15, 'rgb(255,150,110)');
  line(c, 304, 118, 304, 140, '#2c2145', 2.4);
  // bunting between stalls
  c.strokeStyle = 'rgba(20,14,30,0.85)'; c.lineWidth = 2; c.beginPath();
  c.moveTo(238, 252); c.quadraticCurveTo(320, 292, 420, 252); c.stroke();
  const bunt = ['#e5587a', '#ffd97a', '#3f9a5f', '#5b8dd9'];
  for (let i = 0; i < 7; i++) {
    const u = (i + 0.5) / 7, x = 238 + u * 182, y = 252 + 40 * 2 * u * (1 - u);
    poly(c, [[x - 9, y], [x + 9, y], [x, y + 18]], bunt[i % 4]);
  }
  // parasol right foreground
  line(c, 556, 404, 556, 470, '#5a3d26', 5);
  const para = alt ? '#3f9a5f' : '#e5587a';
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + (i / 6) * Math.PI, a1 = Math.PI + ((i + 1) / 6) * Math.PI;
    poly(c, [[556, 404], [556 + Math.cos(a0) * 62, 404 + Math.sin(a0) * 40],
      [556 + Math.cos(a1) * 62, 404 + Math.sin(a1) * 40]], i % 2 ? '#fdf3dd' : para);
  }
  circ(c, 556, 360, 5, '#ffd97a');
  // shoppers silhouettes
  const person = (x, y, s, col, hat) => {
    circ(c, x, y - 52 * s, 11 * s, '#e8b48c');
    if (hat) { ell(c, x, y - 60 * s, 17 * s, 5 * s, hat); rect(c, x - 10 * s, y - 74 * s, 20 * s, 13 * s, hat); }
    poly(c, [[x - 14 * s, y], [x + 14 * s, y], [x + 9 * s, y - 42 * s], [x - 9 * s, y - 42 * s]], col);
    line(c, x - 10 * s, y - 36 * s, x - 20 * s, y - 14 * s, col, 7 * s);
    line(c, x + 10 * s, y - 36 * s, x + 19 * s, y - 16 * s, col, 7 * s);
  };
  person(268, 452, 1, '#3d6fb4', '#ffd97a');
  person(352, 458, 0.92, '#c94f3d', null);
  person(112, 466, 0.85, '#2e8b8b', '#fdf3dd');
  // cat on the cobbles, tail up or down
  cat(c, 392, 420, 0.9, '#3a3444', !alt);
  // crates + sacks foreground left
  rect(c, 18, 424, 46, 38, '#96603c');
  line(c, 18, 424, 64, 462, 'rgba(90,60,30,0.6)', 3); line(c, 64, 424, 18, 462, 'rgba(90,60,30,0.6)', 3);
  ell(c, 86, 448, 20, 15, '#c9b083'); poly(c, [[78, 436], [94, 436], [88, 424]], '#b89a6c');
}

// ---- V · The Observatory Hill ------------------------------------------
function paintObservatory(c, alt, t) {
  rect(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#0e1836'], [0.6, '#1d2b52'], [1, '#33456e']]));
  const rnd = rng(101);
  for (let i = 0; i < 150; i++) {
    const x = rnd() * W, y = rnd() * 330, tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i));
    circ(c, x, y, 0.7 + rnd() * 1.5, `rgba(255,255,255,${(0.3 + rnd() * 0.65) * tw})`);
  }
  // milky way band
  c.save(); c.translate(320, 150); c.rotate(-0.5);
  ell(c, 0, 0, 430, 52, 'rgba(190,205,255,0.10)');
  ell(c, 0, 0, 430, 30, 'rgba(210,222,255,0.10)');
  c.restore();
  // constellation (left): a dipper; one star vanishes in alt
  const stars = [[92, 140], [124, 118], [150, 110], [178, 126], [196, 104], [222, 118], [240, 92]];
  c.strokeStyle = 'rgba(170,195,255,0.55)'; c.lineWidth = 1.8; c.beginPath();
  stars.forEach(([x, y], i) => { if (alt && i === 2) return; i === 0 ? c.moveTo(x, y) : c.lineTo(x, y); });
  c.stroke();
  stars.forEach(([x, y], i) => {
    if (alt && i === 2) return;
    glow(c, x, y, 13, 'rgba(200,218,255,0.7)'); circ(c, x, y, 3.4, '#eef3ff');
  });
  // comet
  const tail = alt ? 150 : 84;
  const cg = c.createLinearGradient(470, 84, 470 + tail, 84 - tail * 0.42);
  cg.addColorStop(0, 'rgba(190,240,255,0.9)'); cg.addColorStop(1, 'rgba(190,240,255,0)');
  c.fillStyle = cg; c.beginPath();
  c.moveTo(470, 84); c.lineTo(470 + tail, 84 - tail * 0.42 - 13); c.lineTo(470 + tail, 84 - tail * 0.42 + 13);
  c.closePath(); c.fill();
  glow(c, 470, 84, 30, 'rgba(190,240,255,0.85)'); circ(c, 470, 84, 7, '#eafcff');
  // ringed planet
  glow(c, 556, 176, 44, 'rgba(240,200,160,0.45)');
  circ(c, 556, 176, 19, '#e8b48c');
  arcStroke(c, 556, 168, 19, 0.3, Math.PI - 0.3, 'rgba(190,130,90,0.7)', 4);
  arcStroke(c, 556, 184, 19, 0.3, Math.PI - 0.3, 'rgba(190,130,90,0.5)', 3);
  if (!alt) {
    c.save(); c.translate(556, 176); c.rotate(-0.32);
    c.strokeStyle = 'rgba(246,225,190,0.95)'; c.lineWidth = 5;
    c.beginPath(); c.ellipse(0, 0, 36, 10, 0, 0, Math.PI * 2); c.stroke();
    c.restore();
  }
  // hill
  ell(c, 320, 560, 470, 190, grad(c, 0, 380, 0, 480, [[0, '#2c4a3e'], [1, '#1c332a']]));
  ell(c, 90, 520, 260, 130, '#24402f'); ell(c, 580, 530, 260, 140, '#203a2c');
  speckles(c, 113, 80, 0, 396, W, 80, 'rgba(160,220,180,0.18)', 1.6);
  // winding path with lanterns
  c.strokeStyle = '#c9b083'; c.lineWidth = 17; c.lineCap = 'round'; c.beginPath();
  c.moveTo(150, 486); c.quadraticCurveTo(240, 436, 292, 402); c.quadraticCurveTo(330, 378, 322, 352); c.stroke();
  c.strokeStyle = 'rgba(120,95,60,0.5)'; c.lineWidth = 2; c.setLineDash([7, 9]); c.beginPath();
  c.moveTo(150, 486); c.quadraticCurveTo(240, 436, 292, 402); c.quadraticCurveTo(330, 378, 322, 352); c.stroke();
  c.setLineDash([]);
  const pathLantern = (x, y, col) => {
    line(c, x, y + 26, x, y - 8, '#2c2118', 4);
    lantern(c, x, y - 16, 10, col);
  };
  pathLantern(228, 420, alt ? 'rgb(120,220,200)' : 'rgb(255,190,100)');
  pathLantern(196, 458, 'rgb(255,190,100)');
  pathLantern(300, 384, 'rgb(255,205,130)');
  // observatory building + dome
  rect(c, 252, 288, 150, 78, '#4a4238');
  for (let i = 0; i < 5; i++) line(c, 252, 304 + i * 15, 402, 304 + i * 15, 'rgba(20,16,12,0.4)', 2.6);
  rect(c, 244, 280, 166, 12, '#5d5244');
  c.fillStyle = '#8a97ad'; c.beginPath(); c.arc(327, 282, 66, Math.PI, 0); c.closePath(); c.fill();
  c.fillStyle = '#76859c'; c.beginPath(); c.arc(327, 282, 66, Math.PI, Math.PI * 1.5); c.lineTo(327, 282); c.fill();
  for (const r of [30, 48]) arcStroke(c, 327, 282, r, Math.PI, 0, 'rgba(50,62,84,0.5)', 2.2);
  // dome slit: wider in alt
  const slitW = alt ? 34 : 17;
  c.save(); c.translate(327, 282); c.rotate(-0.42);
  rect(c, -slitW / 2, -68, slitW, 68, '#141d33');
  rect(c, -slitW / 2 - 4, -68, 4, 68, '#aab6c9'); rect(c, slitW / 2, -68, 4, 68, '#aab6c9');
  c.restore();
  // telescope poking out, angle flips in alt
  c.save(); c.translate(356, 226); c.rotate(alt ? -0.18 : -0.72);
  rrect(c, -14, -13, 104, 26, 9, '#c9a24d');
  rrect(c, 74, -16, 20, 32, 6, '#a8843a');
  ell(c, 94, 0, 5, 13, '#bfe0ea');
  rrect(c, -30, -8, 18, 16, 4, '#8a6d2e');
  line(c, 6, -13, 6, 13, '#8a6d2e', 4); line(c, 52, -13, 52, 13, '#8a6d2e', 4);
  c.restore();
  // door + window
  rrect(c, 310, 316, 32, 50, 13, '#33291e');
  circ(c, 336, 342, 3, '#ffd97a');
  rect(c, 272, 312, 24, 28, '#ffd97a'); glow(c, 284, 326, 30, 'rgba(255,205,110,0.5)');
  line(c, 284, 312, 284, 340, '#4a4238', 3); line(c, 272, 326, 296, 326, '#4a4238', 3);
  rect(c, 362, 312, 24, 28, '#2c3a58'); line(c, 374, 312, 374, 340, '#4a4238', 3);
  // pines + owl tree
  pine(c, 60, 420, 1.5, '#16302a', '#1e4034');
  pine(c, 590, 428, 1.35, '#16302a', '#1e4034');
  pine(c, 168, 396, 0.95, '#1a382e', '#234a3c');
  pine(c, 478, 392, 0.85, '#1a382e', '#234a3c');
  // owl on a branch
  line(c, 76, 356, 150, 342, '#4a3421', 7);
  ell(c, 112, 330, 17, 21, '#8a6a4a');
  ell(c, 112, 338, 11, 13, '#d9c2a0');
  circ(c, 105, 320, 7.5, '#fdf6e3'); circ(c, 119, 320, 7.5, '#fdf6e3');
  if (alt) { line(c, 99, 320, 111, 320, '#4a3421', 2.6); line(c, 113, 320, 125, 320, '#4a3421', 2.6); }
  else { circ(c, 105, 320, 3.4, '#222'); circ(c, 119, 320, 3.4, '#222'); }
  poly(c, [[108, 326], [116, 326], [112, 332]], '#f2a03d');
  poly(c, [[97, 312], [101, 300], [106, 311]], '#8a6a4a');
  poly(c, [[127, 312], [123, 300], [118, 311]], '#8a6a4a');
  // star chart board
  line(c, 492, 424, 478, 466, '#4a3421', 5); line(c, 492, 424, 506, 466, '#4a3421', 5);
  rrect(c, 456, 360, 74, 66, 5, '#20304f');
  rrect(c, 456, 360, 74, 66, 5, 'rgba(0,0,0,0)');
  c.strokeStyle = '#c9a24d'; c.lineWidth = 3; c.beginPath(); c.roundRect(456, 360, 74, 66, 5); c.stroke();
  circ(c, 492, 386, 14, '#f6efce');
  if (alt) circ(c, 484, 380, 12, '#20304f');
  else { circ(c, 487, 382, 3.4, 'rgba(200,190,150,0.7)'); }
  for (let i = 0; i < 3; i++) rect(c, 468, 406 + i * 7, 48 - i * 10, 3, 'rgba(220,230,255,0.65)');
  speckles(c, 127, 12, 462, 366, 62, 54, 'rgba(255,255,255,0.8)', 1.1);
  // fireflies
  const flies = alt ? 5 : 13;
  const r5 = rng(131);
  for (let i = 0; i < flies; i++) {
    const x = 340 + r5() * 130, y = 404 + r5() * 44 + Math.sin(t * 2 + i * 2.1) * 3;
    glow(c, x, y, 11, 'rgba(220,255,150,0.75)'); circ(c, x, y, 2.2, '#eaffb0');
  }
  // grass tufts + rocks
  for (let i = 0; i < 12; i++) {
    const x = 30 + i * 52, y = 458 + (i % 3) * 8;
    line(c, x, y, x - 5, y - 13, '#2e5a44', 2.4); line(c, x + 4, y, x + 5, y - 15, '#357050', 2.4);
  }
  ell(c, 420, 452, 24, 11, '#5d6b7a'); ell(c, 84, 466, 30, 12, '#52616e');
}

// ---- VI · The Coral Reef -----------------------------------------------
function paintReef(c, alt, t) {
  rect(c, 0, 0, W, H, grad(c, 0, 0, 0, H, [[0, '#7fd4d9'], [0.45, '#2e9db4'], [1, '#14607e']]));
  // god rays
  for (let i = 0; i < 5; i++) {
    poly(c, [[70 + i * 130, 0], [120 + i * 130, 0], [180 + i * 130, 330], [90 + i * 130, 330]],
      'rgba(255,255,230,0.10)');
  }
  // far silhouettes
  ell(c, 80, 420, 190, 90, 'rgba(16,80,105,0.55)');
  ell(c, 580, 430, 200, 100, 'rgba(16,80,105,0.5)');
  speckles(c, 139, 90, 0, 0, W, 380, 'rgba(255,255,255,0.35)', 1.4);
  // sand
  ell(c, 320, 540, 480, 130, grad(c, 0, 420, 0, 480, [[0, '#f2ddae'], [1, '#dfc084']]));
  speckles(c, 149, 70, 0, 428, W, 48, 'rgba(170,140,90,0.5)', 1.7);
  const fish = (c, x, y, s, col, flip = 1, stripe = null) => {
    c.save(); c.translate(x, y); c.scale(flip * s, s);
    ell(c, 0, 0, 20, 11, col);
    poly(c, [[-18, 0], [-32, -11], [-32, 11]], col);
    poly(c, [[-4, -9], [6, -17], [10, -8]], col);
    if (stripe) { rect(c, 4, -11, 6, 22, '#fdf6e3'); if (stripe > 1) rect(c, -8, -10, 6, 20, '#fdf6e3'); }
    circ(c, 12, -2, 2.6, '#16303a');
    arcStroke(c, 16, 3, 4, 0.4, 2.2, 'rgba(0,0,0,0.35)', 1.8);
    c.restore();
  };
  // school: one fish recolours in alt
  const school = [[110, 118], [150, 140], [192, 116], [132, 166], [176, 160], [216, 142]];
  school.forEach(([x, y], i) => {
    const bob = Math.sin(t * 1.6 + i * 1.3) * 3;
    fish(c, x, y + bob, 0.85, alt && i === 1 ? '#e5587a' : '#ffd97a', 1);
  });
  fish(c, 258, 250 + Math.sin(t * 1.8) * 3, 1.05, '#f27d2e', 1, alt ? 1 : 2);
  fish(c, 452, 120 + Math.cos(t * 1.4) * 3, 0.9, '#5b8dd9', -1);
  fish(c, 508, 160, 0.7, '#8a6fd6', -1);
  // turtle
  const tx = 430, ty = 196 + Math.sin(t * 0.9) * 4;
  ell(c, tx - 52, ty + 18, 20, 9, '#3f9a7a', 0.7);   // back flipper
  ell(c, tx + 46, ty + 22, 22, 9, '#3f9a7a', -0.6); // front flipper
  ell(c, tx, ty, 58, 38, '#2e7d5f');
  ell(c, tx, ty - 4, 48, 30, '#3f9a7a');
  for (const [dx, dy, r] of [[-26, -12, 11], [0, -18, 13], [26, -12, 11], [-14, 8, 10], [14, 8, 10]])
    ell(c, tx + dx, ty + dy, r, r * 0.78, 'rgba(24,90,66,0.65)');
  if (alt) ell(c, tx + 2, ty - 2, 9, 7, '#ffd97a');
  circ(c, tx + 66, ty - 8, 15, '#4fae8a');
  circ(c, tx + 71, ty - 12, 2.8, '#16303a');
  arcStroke(c, tx + 72, ty - 2, 5, 0.3, 1.9, 'rgba(0,0,0,0.4)', 2);
  circ(c, tx + 62, ty - 2, 4, 'rgba(255,170,170,0.7)');
  // seahorse: faces left, or right in alt
  c.save(); c.translate(556, 120); c.scale(alt ? -1 : 1, 1);
  c.strokeStyle = '#f2a03d'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath();
  c.moveTo(0, -26); c.quadraticCurveTo(16, -6, 8, 14); c.quadraticCurveTo(2, 30, -12, 30);
  c.quadraticCurveTo(-24, 30, -20, 18); c.stroke();
  circ(c, 2, -30, 10, '#f2a03d');
  poly(c, [[8, -34], [26, -30], [9, -25]], '#f2a03d');
  circ(c, 5, -33, 2.2, '#16303a');
  poly(c, [[-6, -38], [-2, -50], [4, -39]], '#e5583d');
  ell(c, -10, -8, 12, 6, 'rgba(255,220,150,0.85)', -0.7);
  for (let i = 0; i < 4; i++) line(c, -6 + i * 3, -18 + i * 11, 8 + i * 1, -16 + i * 11, 'rgba(160,90,30,0.55)', 2.2);
  c.restore();
  // clam with pearl
  ell(c, 84, 262, 34, 15, '#b48ec9');
  if (alt) {
    ell(c, 84, 232, 34, 15, '#c9a6dd', -0.25);
    glow(c, 84, 250, 26, 'rgba(255,240,220,0.9)'); circ(c, 84, 250, 9, '#fdf6e3');
    circ(c, 81, 247, 3, '#fff');
  } else {
    ell(c, 84, 250, 34, 14, '#c9a6dd');
    for (let i = 0; i < 5; i++) line(c, 58 + i * 13, 240, 58 + i * 13, 262, 'rgba(110,70,140,0.5)', 2.4);
  }
  // coral garden left
  const coral = (x, y, s, col, branches) => {
    c.strokeStyle = col; c.lineCap = 'round';
    const branch = (bx, by, ang, len, wdt, depth) => {
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      c.lineWidth = wdt; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.stroke();
      circ(c, ex, ey, wdt * 0.62, col);
      if (depth > 0) {
        branch(ex, ey, ang - 0.55, len * 0.72, wdt * 0.72, depth - 1);
        branch(ex, ey, ang + 0.5, len * 0.72, wdt * 0.72, depth - 1);
      }
    };
    branch(x, y, -Math.PI / 2, 34 * s, 11 * s, branches);
  };
  coral(196, 428, 1.15, '#e5587a', 3);
  if (alt) coral(232, 432, 0.8, '#f27d9e', 2);
  coral(128, 440, 0.8, '#f2a03d', 2);
  coral(560, 446, 0.95, '#8a6fd6', 3);
  // seaweed
  for (const [x, hgt, col] of [[40, 120, '#2e8b6b'], [66, 88, '#3fae7f'], [606, 110, '#2e8b6b'], [330, 66, '#3fae7f']]) {
    c.strokeStyle = col; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath();
    c.moveTo(x, 462);
    c.bezierCurveTo(x - 16, 462 - hgt * 0.4, x + 16, 462 - hgt * 0.7, x + Math.sin(t * 1.2 + x) * 6, 462 - hgt);
    c.stroke();
  }
  // anemone
  const anem = alt ? '#5b8dd9' : '#e558b0';
  ell(c, 492, 448, 34, 16, anem);
  for (let i = 0; i < 13; i++) {
    const a = Math.PI + (i / 12) * Math.PI;
    const ex = 492 + Math.cos(a) * 30, ey = 446 + Math.sin(a) * 26;
    line(c, 492 + Math.cos(a) * 12, 446, ex, ey, anem, 5);
    circ(c, ex, ey, 4.4, '#ffd9ec');
  }
  // treasure chest
  rect(c, 276, 398, 88, 44, '#7a5233');
  for (let i = 0; i < 3; i++) line(c, 276, 410 + i * 12, 364, 410 + i * 12, 'rgba(50,32,18,0.6)', 2.6);
  rect(c, 276, 398, 12, 44, '#c9a24d'); rect(c, 352, 398, 12, 44, '#c9a24d');
  if (alt) {
    c.save(); c.translate(276, 398); c.rotate(-0.85);
    rrect(c, 0, -26, 88, 28, 12, '#8a5f3c'); rect(c, 0, -26, 12, 28, '#c9a24d'); rect(c, 76, -26, 12, 28, '#c9a24d');
    c.restore();
    glow(c, 320, 392, 52, 'rgba(255,220,130,0.85)');
    for (let i = 0; i < 9; i++) circ(c, 288 + i * 8, 396 - (i % 3) * 5, 6, '#ffd97a');
    flower(c, 306, 384, 7, '#e5587a', '#fff'); flower(c, 336, 382, 7, '#5b8dd9', '#fff');
  } else {
    rrect(c, 276, 372, 88, 30, 13, '#8a5f3c');
    rect(c, 276, 372, 12, 30, '#c9a24d'); rect(c, 352, 372, 12, 30, '#c9a24d');
  }
  rrect(c, 310, 392, 20, 22, 4, '#ffd97a'); circ(c, 320, 402, 4, '#8a6d2e');
  // starfish
  const starfish = (x, y, s, col) => {
    c.save(); c.translate(x, y); c.rotate(0.4);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ell(c, Math.cos(a) * 13 * s, Math.sin(a) * 13 * s, 13 * s, 6.5 * s, col, a);
    }
    circ(c, 0, 0, 9 * s, col);
    speckles(c, x, 8, -10 * s, -10 * s, 20 * s, 20 * s, 'rgba(255,255,255,0.7)', 1.3);
    c.restore();
  };
  if (!alt) starfish(104, 424, 1.1, '#f27d2e');
  starfish(420, 452, 0.85, '#e5587a');
  // shells + pebbles
  for (const [x, col] of [[240, '#f6d9e8'], [392, '#f2ddae'], [160, '#d9ecf6']]) {
    ell(c, x, 458, 15, 9, col);
    for (let i = 0; i < 4; i++) line(c, x - 9 + i * 6, 452, x - 9 + i * 6, 463, 'rgba(150,120,90,0.5)', 1.8);
  }
  // bubble vent
  ell(c, 540, 392, 26, 13, '#5d7a8a'); ell(c, 540, 386, 17, 8, '#42566b');
  const bubbles = alt ? 12 : 4;
  const r6 = rng(151);
  for (let i = 0; i < bubbles; i++) {
    const bx2 = 528 + r6() * 26, by2 = 372 - r6() * 108 - ((t * 22 + i * 17) % 26);
    arcStroke(c, bx2, by2, 3.5 + r6() * 5.5, 0, Math.PI * 2, 'rgba(230,250,255,0.85)', 1.8);
    circ(c, bx2 - 2, by2 - 2, 1.4, 'rgba(255,255,255,0.9)');
  }
  // jellyfish drifting top-left
  const jx = 330 + Math.sin(t * 0.6) * 8, jy = 66 + Math.cos(t * 0.8) * 4;
  ell(c, jx, jy, 22, 16, 'rgba(255,190,220,0.75)');
  for (let i = 0; i < 5; i++) {
    c.strokeStyle = 'rgba(255,170,210,0.8)'; c.lineWidth = 3; c.beginPath();
    c.moveTo(jx - 16 + i * 8, jy + 10);
    c.quadraticCurveTo(jx - 20 + i * 8, jy + 30, jx - 14 + i * 8, jy + 46); c.stroke();
  }
  circ(c, jx - 6, jy - 2, 2, '#7a3a5c'); circ(c, jx + 6, jy - 2, 2, '#7a3a5c');
}

const PAINTERS = [paintConservatory, paintHarbor, paintCabin, paintMarket, paintObservatory, paintReef];

export function drawScene(ctx, levelIndex, alt, timeSec = 0) {
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  PAINTERS[levelIndex](ctx, alt, timeSec);
  ctx.restore();
}
