// The Clockwork Conservatory — game logic.
// Two canvases show the same painted scene; the right one carries the
// differences. Clicking either picture marks a difference on both.

import { LEVELS, W, H, drawScene } from './scenes.js';
import {
  setSoundEnabled, soundEnabled,
  playFound, playMiss, playHint, playWin, playLose, playClick,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const SHOT = params.get('shot'); // menu | play | play2 | end — screenshot staging

const state = {
  screen: 'menu',
  mode: 'relaxed',           // relaxed | clock
  level: 0,
  found: new Set(),
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  score: 0,
  combo: 0,
  elapsed: 0,
  playing: false,
  paused: false,
  hover: null,               // {x,y} in panel space, mirrored on both panels
  reticle: { x: W / 2, y: H / 2, active: false },
  hintMark: null,            // {x,y,until}
  ripples: [],               // {x,y,t0,good}
  shakeUntil: 0,
  lastFindAt: 0,
};

const progress = loadProgress();
function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem('clockwork-conservatory') || '{}');
  } catch { return {}; }
}
function saveProgress() {
  try { localStorage.setItem('clockwork-conservatory', JSON.stringify(progress)); } catch { /* private mode */ }
}

// ---- menu ---------------------------------------------------------------
function buildMenu() {
  const grid = $('level-grid');
  grid.innerHTML = '';
  LEVELS.forEach((level, i) => {
    const card = document.createElement('button');
    card.className = 'level-card';
    card.type = 'button';
    const thumb = document.createElement('canvas');
    thumb.width = W; thumb.height = H;
    drawScene(thumb.getContext('2d'), i, false, 2.5);
    const best = progress[level.id];
    const stars = best ? '★'.repeat(best.stars) + '☆'.repeat(3 - best.stars) : '☆☆☆';
    card.appendChild(thumb);
    const body = document.createElement('div');
    body.className = 'card-body';
    body.innerHTML =
      `<h3>${level.name}</h3><p class="place">${level.place}</p>` +
      `<div class="meta"><span>${level.diffs.length} differences</span>` +
      `<span class="stars">${stars}</span>` +
      `<span>${best ? 'best ' + best.score : 'unplayed'}</span></div>`;
    card.appendChild(body);
    card.addEventListener('click', () => { playClick(); startLevel(i); });
    grid.appendChild(card);
  });
  drawScene($('preview-a').getContext('2d'), 0, false, 2.5);
  drawScene($('preview-b').getContext('2d'), 0, true, 2.5);
  const done = LEVELS.filter((l) => progress[l.id]).length;
  const totalStars = LEVELS.reduce((s, l) => s + (progress[l.id]?.stars || 0), 0);
  $('menu-progress').textContent = done === 0
    ? 'The cabinet is wound and waiting. Choose a scene.'
    : `${done} of ${LEVELS.length} scenes solved · ${totalStars} of ${LEVELS.length * 3} stars collected.`;
}

function showScreen(name) {
  state.screen = name;
  $('screen-menu').classList.toggle('hidden', name !== 'menu');
  $('screen-play').classList.toggle('hidden', name !== 'play');
}

// ---- level flow ---------------------------------------------------------
function startLevel(index) {
  state.level = index;
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.score = 0;
  state.combo = 0;
  state.elapsed = 0;
  state.playing = true;
  state.paused = false;
  state.hintMark = null;
  state.ripples = [];
  state.reticle.active = false;
  hideOverlay();
  showScreen('play');
  const level = LEVELS[index];
  $('hud-level').textContent = level.name;
  $('hud-place').textContent = level.place;
  $('hud-time-label').textContent = state.mode === 'clock' ? 'time left' : 'time';
  $('found-list').innerHTML = '<li class="log-empty">None yet — compare slowly, edge to edge.</li>';
  updateHud();
  toast(`${level.diffs.length} differences hide between the twins.`);
}

function remaining() { return LEVELS[state.level].diffs.length - state.found.size; }
function timeLeft() { return Math.max(0, LEVELS[state.level].timeLimit - state.elapsed); }

function updateHud() {
  const level = LEVELS[state.level];
  $('hud-remaining').textContent = remaining();
  $('hud-found').textContent = `${state.found.size} / ${level.diffs.length}`;
  $('hud-score').textContent = state.score;
  $('hud-mistakes').textContent = state.mistakes;
  $('hint-count').textContent = `×${state.hintsLeft}`;
  $('btn-hint').disabled = state.hintsLeft <= 0 || !state.playing;
  const pips = $('hud-pips');
  pips.innerHTML = level.diffs.map((_, i) => `<i class="${state.found.has(i) ? 'on' : ''}"></i>`).join('');
  updateClock();
}

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
function updateClock() {
  const el = $('hud-time');
  if (state.mode === 'clock') {
    el.textContent = fmtTime(timeLeft());
    el.classList.toggle('danger', timeLeft() <= 30 && state.playing);
  } else {
    el.textContent = fmtTime(state.elapsed);
    el.classList.remove('danger');
  }
}

let toastTimer = 0;
function toast(text, ms = 2600) {
  const el = $('toast');
  el.textContent = text;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), ms);
}

// ---- marking differences --------------------------------------------------
function markAt(x, y) {
  if (!state.playing || state.paused) return;
  const level = LEVELS[state.level];
  let best = -1, bestDist = Infinity;
  level.diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  const now = performance.now() / 1000;
  if (best >= 0) {
    state.found.add(best);
    state.combo = now - state.lastFindAt < 12 ? state.combo + 1 : 0;
    state.lastFindAt = now;
    const gained = 100 + state.combo * 20;
    state.score += gained;
    state.ripples.push({ x: level.diffs[best].x, y: level.diffs[best].y, t0: now, good: true });
    playFound(state.combo);
    addToLog(level.diffs[best].label);
    toast(remaining() === 0 ? 'That was the last one!' :
      `${level.diffs[best].label}  ·  +${gained}${state.combo ? `  (combo ×${state.combo + 1})` : ''}`);
    if (state.hintMark && Math.hypot(state.hintMark.x - level.diffs[best].x, state.hintMark.y - level.diffs[best].y) < 4)
      state.hintMark = null;
    updateHud();
    if (remaining() === 0) finishLevel(true);
  } else {
    state.mistakes++;
    state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    if (state.mode === 'clock') state.elapsed += 5; // wrong clicks cost five seconds
    state.ripples.push({ x, y, t0: now, good: false });
    state.shakeUntil = now + 0.32;
    playMiss();
    toast(state.mode === 'clock' ? 'Not there — five seconds melt away.' : 'Not there. The twins agree at that spot.');
    updateHud();
  }
}

function addToLog(label) {
  const list = $('found-list');
  const empty = list.querySelector('.log-empty');
  if (empty) empty.remove();
  const li = document.createElement('li');
  li.textContent = label;
  list.appendChild(li);
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft <= 0) return;
  const level = LEVELS[state.level];
  const open = level.diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  const pick = level.diffs[open[Math.floor(Math.random() * open.length)]];
  state.hintsLeft--;
  state.hintsUsed++;
  state.score = Math.max(0, state.score - 50);
  state.hintMark = { x: pick.x, y: pick.y, until: performance.now() / 1000 + 3.2 };
  playHint();
  toast('Something glints in that neighbourhood…');
  updateHud();
}

function starsFor() {
  const level = LEVELS[state.level];
  let stars = 3;
  if (state.mistakes >= 3 || state.hintsUsed >= 2) stars = 2;
  if (state.mistakes >= 6 || state.hintsUsed >= 3) stars = 1;
  if (state.mode === 'clock' && timeLeft() < level.timeLimit * 0.15) stars = Math.min(stars, 2);
  return stars;
}

function finishLevel(won) {
  state.playing = false;
  const level = LEVELS[state.level];
  if (!won) {
    playLose();
    showOverlay({
      eyebrow: level.name,
      title: 'The cabinet locks',
      stars: 0,
      body: `<p>Time ran out with <strong>${remaining()}</strong> difference${remaining() === 1 ? '' : 's'} still hiding.</p>
             <table><tr><td>Found</td><td>${state.found.size} / ${level.diffs.length}</td></tr>
             <tr><td>Score</td><td>${state.score}</td></tr></table>`,
      actions: [
        { label: 'Try again', brass: true, fn: () => startLevel(state.level) },
        { label: 'All scenes', fn: goMenu },
      ],
    });
    return;
  }
  const timeBonus = state.mode === 'clock' ? Math.round(timeLeft()) * 2 : Math.max(0, 300 - Math.round(state.elapsed));
  state.score += timeBonus;
  const stars = starsFor();
  const prev = progress[level.id];
  if (!prev || state.score > prev.score || stars > prev.stars) {
    progress[level.id] = {
      score: Math.max(state.score, prev?.score || 0),
      stars: Math.max(stars, prev?.stars || 0),
    };
    saveProgress();
  }
  playWin();
  updateHud();
  const isLast = state.level === LEVELS.length - 1;
  const allDone = LEVELS.every((l) => progress[l.id]);
  showOverlay({
    eyebrow: level.name,
    title: allDone && isLast ? 'The cabinet is yours' : 'Every difference found',
    stars,
    body: `<table>
             <tr><td>Differences</td><td>${level.diffs.length} / ${level.diffs.length}</td></tr>
             <tr><td>Time</td><td>${fmtTime(state.elapsed)}</td></tr>
             <tr><td>Mistakes</td><td>${state.mistakes}</td></tr>
             <tr><td>Hints used</td><td>${state.hintsUsed}</td></tr>
             <tr><td>Time bonus</td><td>+${timeBonus}</td></tr>
             <tr><td>Score</td><td>${state.score}</td></tr>
           </table>
           ${allDone ? '<p>All six scenes solved — the clockwork keeper bows to your eyes.</p>' : ''}`,
    actions: [
      ...(isLast ? [] : [{ label: 'Next scene', brass: true, fn: () => startLevel(state.level + 1) }]),
      { label: 'Play again', brass: isLast, fn: () => startLevel(state.level) },
      { label: 'All scenes', fn: goMenu },
    ],
  });
}

function goMenu() {
  state.playing = false;
  hideOverlay();
  buildMenu();
  showScreen('menu');
}

// ---- overlay --------------------------------------------------------------
function showOverlay({ eyebrow, title, stars, body, actions }) {
  $('overlay-eyebrow').textContent = eyebrow || '';
  $('overlay-title').textContent = title;
  $('overlay-stars').innerHTML = stars
    ? '★'.repeat(stars) + `<span class="dim">${'★'.repeat(3 - stars)}</span>` : '';
  $('overlay-body').innerHTML = body;
  const box = $('overlay-actions');
  box.innerHTML = '';
  actions.forEach(({ label, brass, fn }) => {
    const b = document.createElement('button');
    b.className = 'btn' + (brass ? ' brass' : '');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', () => { playClick(); fn(); });
    box.appendChild(b);
  });
  $('overlay').classList.remove('hidden');
}
function hideOverlay() { $('overlay').classList.add('hidden'); }

function showHow() {
  showOverlay({
    eyebrow: 'The keeper explains',
    title: 'How to play',
    stars: 0,
    body: `<ul>
      <li>The two pictures are twins — except for the differences the clockwork slipped in.</li>
      <li><strong>Click either picture</strong> where they disagree. A brass ring marks it on both, and the counter of what remains drops.</li>
      <li>Hovering shows a mirrored cursor on the twin, so your eyes can walk both pictures at once.</li>
      <li>Wrong clicks cost 25 points — and five seconds against the clock. Quick finds in a row build a combo bonus.</li>
      <li>You carry <strong>three hints</strong> per scene; each makes one hiding place glint, for 50 points.</li>
      <li>Keyboard: arrow keys move the reticle, <kbd>Enter</kbd> marks, <kbd>H</kbd> hints, <kbd>P</kbd> pauses, <kbd>R</kbd> restarts.</li>
    </ul>`,
    actions: [{ label: 'Back to the cabinet', brass: true, fn: hideOverlay }],
  });
}

function togglePause(force) {
  if (!state.playing) return;
  state.paused = force !== undefined ? force : !state.paused;
  $('btn-pause').textContent = state.paused ? 'Resume' : 'Pause';
  if (state.paused) {
    showOverlay({
      eyebrow: LEVELS[state.level].name,
      title: 'Paused',
      stars: 0,
      body: `<p>The twins hold still. ${remaining()} difference${remaining() === 1 ? '' : 's'} remain${remaining() === 1 ? 's' : ''}.</p>`,
      actions: [
        { label: 'Resume', brass: true, fn: () => togglePause(false) },
        { label: 'Restart scene', fn: () => startLevel(state.level) },
        { label: 'All scenes', fn: goMenu },
      ],
    });
  } else hideOverlay();
}

// ---- rendering --------------------------------------------------------------
const panelA = $('panel-a'), panelB = $('panel-b');
const ctxA = panelA.getContext('2d'), ctxB = panelB.getContext('2d');

function drawPanel(ctx, alt, t) {
  const level = LEVELS[state.level];
  ctx.save();
  if (t < state.shakeUntil) {
    const k = (state.shakeUntil - t) / 0.32;
    ctx.translate(Math.sin(t * 90) * 5 * k, 0);
  }
  drawScene(ctx, state.level, alt, SHOT ? 2.5 : t);
  // found markers: brass rings on both twins
  for (const i of state.found) {
    const d = level.diffs[i];
    ctx.strokeStyle = 'rgba(40,26,8,0.55)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#e8c877'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#c94f3d';
    ctx.beginPath(); ctx.arc(d.x, d.y - d.r * 0.82, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fdf6e3'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(d.x, d.y - d.r * 0.82, 5, 0, Math.PI * 2); ctx.stroke();
  }
  // hint glint
  if (state.hintMark && t < state.hintMark.until) {
    const { x, y } = state.hintMark;
    const pulse = 34 + Math.sin(t * 7) * 9;
    ctx.strokeStyle = 'rgba(255,233,168,0.95)'; ctx.lineWidth = 3.4;
    ctx.setLineDash([9, 7]); ctx.lineDashOffset = -t * 40;
    ctx.beginPath(); ctx.arc(x, y, pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  // ripples
  state.ripples = state.ripples.filter((r) => t - r.t0 < 0.65);
  for (const r of state.ripples) {
    const age = (t - r.t0) / 0.65;
    ctx.strokeStyle = r.good ? `rgba(232,200,119,${1 - age})` : `rgba(255,120,100,${1 - age})`;
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(r.x, r.y, 8 + age * 40, 0, Math.PI * 2); ctx.stroke();
    if (!r.good) {
      ctx.lineWidth = 3.6; ctx.lineCap = 'round';
      const s = 10;
      ctx.beginPath();
      ctx.moveTo(r.x - s, r.y - s); ctx.lineTo(r.x + s, r.y + s);
      ctx.moveTo(r.x + s, r.y - s); ctx.lineTo(r.x - s, r.y + s);
      ctx.stroke();
    }
  }
  // mirrored hover cursor + keyboard reticle
  const cursor = state.reticle.active ? state.reticle : state.hover;
  if (cursor && state.playing && !state.paused) {
    ctx.strokeStyle = 'rgba(253,246,227,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cursor.x, cursor.y, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(40,26,8,0.65)';
    ctx.beginPath(); ctx.arc(cursor.x, cursor.y, 17.5, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(253,246,227,0.95)';
    ctx.beginPath(); ctx.arc(cursor.x, cursor.y, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  if (state.paused) {
    ctx.fillStyle = 'rgba(16,28,20,0.55)';
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}

let lastFrame = performance.now();
function loop(nowMs) {
  const dt = Math.min(0.1, (nowMs - lastFrame) / 1000);
  lastFrame = nowMs;
  if (state.screen === 'play') {
    if (state.playing && !state.paused && !SHOT) {
      state.elapsed += dt;
      updateClock();
      if (state.mode === 'clock' && timeLeft() <= 0) finishLevel(false);
    }
    const t = nowMs / 1000;
    drawPanel(ctxA, false, t);
    drawPanel(ctxB, true, t);
  }
  requestAnimationFrame(loop);
}

// ---- input ------------------------------------------------------------------
function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * W,
    y: (event.clientY - rect.top) / rect.height * H,
  };
}
for (const canvas of [panelA, panelB]) {
  canvas.addEventListener('pointermove', (e) => {
    state.hover = panelPoint(canvas, e);
    state.reticle.active = false;
  });
  canvas.addEventListener('pointerleave', () => { state.hover = null; });
  canvas.addEventListener('click', (e) => {
    const p = panelPoint(canvas, e);
    markAt(p.x, p.y);
  });
  canvas.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 26 : 11;
    const r = state.reticle;
    if (e.key.startsWith('Arrow')) {
      r.active = true;
      if (e.key === 'ArrowLeft') r.x = Math.max(0, r.x - step);
      if (e.key === 'ArrowRight') r.x = Math.min(W, r.x + step);
      if (e.key === 'ArrowUp') r.y = Math.max(0, r.y - step);
      if (e.key === 'ArrowDown') r.y = Math.min(H, r.y + step);
      e.preventDefault();
    } else if (e.key === 'Enter' || e.key === ' ') {
      r.active = true;
      markAt(r.x, r.y);
      e.preventDefault();
    }
  });
}
document.addEventListener('keydown', (e) => {
  if (state.screen !== 'play') return;
  const k = e.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'p' || k === 'escape') togglePause();
  else if (k === 'r') startLevel(state.level);
});

$('btn-hint').addEventListener('click', useHint);
$('btn-pause').addEventListener('click', () => togglePause());
$('btn-restart').addEventListener('click', () => { playClick(); startLevel(state.level); });
$('btn-menu').addEventListener('click', () => { playClick(); goMenu(); });
$('btn-how').addEventListener('click', () => { playClick(); showHow(); });
$('btn-sound').addEventListener('click', () => {
  const on = !soundEnabled();
  setSoundEnabled(on);
  $('btn-sound').textContent = on ? 'Sound on' : 'Sound off';
  $('btn-sound').setAttribute('aria-pressed', String(on));
  if (on) playClick();
});
for (const [id, mode] of [['mode-relaxed', 'relaxed'], ['mode-clock', 'clock']]) {
  $(id).addEventListener('click', () => {
    state.mode = mode;
    $('mode-relaxed').classList.toggle('selected', mode === 'relaxed');
    $('mode-clock').classList.toggle('selected', mode === 'clock');
    playClick();
  });
}

// ---- boot + screenshot staging ---------------------------------------------
buildMenu();
showScreen('menu');
if (SHOT === 'play' || SHOT === 'play2' || SHOT === 'end') {
  const levelIndex = Math.min(LEVELS.length - 1, Math.max(0, Number(params.get('level') ?? (SHOT === 'play2' ? 3 : 0))));
  startLevel(levelIndex);
  const level = LEVELS[levelIndex];
  const preFound = SHOT === 'end' ? level.diffs.length : 3;
  for (let i = 0; i < preFound; i++) {
    state.found.add(i);
    addToLog(level.diffs[i].label);
  }
  state.score = SHOT === 'end' ? 1240 : 360;
  state.elapsed = SHOT === 'end' ? 96 : 74;
  state.mistakes = SHOT === 'end' ? 1 : 0;
  $('toast').classList.add('hidden');
  updateHud();
  if (SHOT === 'end') {
    state.playing = false;
    showOverlay({
      eyebrow: level.name,
      title: 'Every difference found',
      stars: 3,
      body: `<table>
               <tr><td>Differences</td><td>${level.diffs.length} / ${level.diffs.length}</td></tr>
               <tr><td>Time</td><td>1:36</td></tr>
               <tr><td>Mistakes</td><td>1</td></tr>
               <tr><td>Hints used</td><td>0</td></tr>
               <tr><td>Time bonus</td><td>+204</td></tr>
               <tr><td>Score</td><td>1240</td></tr>
             </table>`,
      actions: [
        { label: 'Next scene', brass: true, fn: () => startLevel(1) },
        { label: 'Play again', fn: () => startLevel(0) },
        { label: 'All scenes', fn: goMenu },
      ],
    });
  }
}
requestAnimationFrame(loop);
