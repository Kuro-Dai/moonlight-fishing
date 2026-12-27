if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h) {
    this.beginPath(); this.rect(x, y, w, h); return this;
  };
}


const LS = {
  gold: 'resv_gold', rod: 'resv_rod', line: 'resv_line',
  bg: 'resv_bg',
  bait: 'resv_bait', chum: 'resv_chum', depth: 'resv_depth',
  hook: 'resv_hook', hsize: 'resv_hsize', chemi: 'resv_chemi',
  bqty: id => 'resv_bqty_' + id,
  dex: id => 'resv_dex_' + id
};
function getNum(k, def) {
  const v = localStorage.getItem(k);
  const n = v === null ? NaN : Number(v);
  return Number.isFinite(n) ? n : def;
}
function saveKey(k, v) { localStorage.setItem(k, String(v)); }

let activeBg = localStorage.getItem(LS.bg) || 'pond';
if (!BGS.some(b => b.id === activeBg)) activeBg = 'pond';
let activeDexTab = 'all';
function rodKeyFor(bg) { return bg === 'pond' ? LS.rod : `resv_rod_${bg}`; }
function lineKeyFor(bg) { return bg === 'pond' ? LS.line : `resv_line_${bg}`; }
function curRods() { return RODS_BY_BG[activeBg] || RODS; }
function curLines() { return LINES_BY_BG[activeBg] || LINES; }
function depthsFor(bg) { return DEPTHS_BY_BG[bg] || DEPTHS; }
function curDepths() { return depthsFor(activeBg); }
function curChemis() { return CHEMIS_BY_BG[activeBg] || CHEMIS; }
function curBgMeta() { return BGS.find(b => b.id === activeBg) || BGS[0]; }
let gold = getNum(LS.gold, 200);
let rodLv = getNum(rodKeyFor(activeBg), 0);
let lineLv = getNum(lineKeyFor(activeBg), 0);
let activeBait = localStorage.getItem(LS.bait) || 'worm';
let chumQty = getNum(LS.chum, 3);
let depthIdx = getNum(LS.depth, 1);
let hookIdx = getNum(LS.hook, 1);
let hookSize = Math.max(1, Math.min(3, getNum(LS.hsize, 2)));
let chemiIdx = getNum(LS.chemi, 0);
const baitQty = {};
BAITS.forEach(b => { baitQty[b.id] = b.free ? 999 : getNum(LS.bqty(b.id), b.id === 'gluten' ? 8 : 0); });
const dexMap = {};
FISH.forEach(f => {
  try { const raw = localStorage.getItem(LS.dex(f.id)); if (raw) dexMap[f.id] = JSON.parse(raw); } catch (e) {}
});
function saveGold(v) { gold = Math.max(0, Math.round(v)); saveKey(LS.gold, gold); goldVal.textContent = gold.toLocaleString(); }

const world = document.getElementById('world');
const ctx = world.getContext('2d', { alpha: false });
const pipCanvas = document.getElementById('pipCanvas');
const pctx = pipCanvas.getContext('2d', { alpha: false });
const pipWrap = document.getElementById('pipWrap');
const pipState = document.getElementById('pipState');
const pipNote = document.getElementById('pipNote');
const goldVal = document.getElementById('goldVal');
const clockVal = document.getElementById('clockVal');
const cueEl = document.getElementById('cue');
const chumTag = document.getElementById('chumTag');
const chumSecEl = document.getElementById('chumSec');
const snackTag = document.getElementById('snackTag');
let activeSnack = null, snackTimer = 0, lastSnackSec = -1;
const fightBar = document.getElementById('fightBar');
const fightFill = document.getElementById('fightFill');
const fightProgFill = document.getElementById('fightProgFill');
const fightTensionText = document.getElementById('fightTensionText');
const fightDistText = document.getElementById('fightDistText');
const mainBtn = document.getElementById('mainBtn');
const chumBtn = document.getElementById('chumBtn');
const chumQtyLbl = document.getElementById('chumQtyLbl');
const toastEl = document.getElementById('toast');

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg; toastEl.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1400);
}

// High-res 90s PC pixel-art framebuffer (finer, richer 《낚시광》 density!)
const PIX_SCALE = 1.65;
let VW = 236, VH = 510, horizonY = 174;
const SKY_BANDS = ['#03090f','#06121a','#091b24','#0d2630','#11313a','#173c44'];
const bgCanvas = document.createElement('canvas');
const bgCtx = bgCanvas.getContext('2d');
const ridgeCanvas = document.createElement('canvas');
const ridgeCtx = ridgeCanvas.getContext('2d');
const plantCanvas = document.createElement('canvas');
const plantCtx = plantCanvas.getContext('2d');
const moonCanvas = document.createElement('canvas');
moonCanvas.width = 48; moonCanvas.height = 48;
const moonCtx = moonCanvas.getContext('2d');
let lastPlantT = -1;
// Random moon phase each session: 0=보름달, 1=볼록달, 2=반달, 3=초승달, 4=그믐달
const MOON_PHASE = Math.floor(Math.random() * 5);
const MOON_START_X = 0.22 + Math.random() * 0.14; // subtle horizontal variety
const SKY_DARK = MOON_PHASE / 4; // 0 (보름달) -> 1 (그믐달): stars get crisper
let sessionStartT = -1;
let skyBandH = 28;
let bgMx = 0;

// Background pixel stars (scattered naturally across the sky, no constellations)
const SKY_STARS = Array.from({ length: 30 }, (_, i) => {
  const rx = Math.sin(i * 12.9898 + 1.3) * 43758.5453;
  const ry = Math.sin(i * 78.233 + 4.7) * 24634.6345;
  return {
    x: 0.03 + (rx - Math.floor(rx)) * 0.94,
    y: 0.04 + (ry - Math.floor(ry)) * 0.64,
    ph: i * 1.9 + (rx - Math.floor(rx)) * 2.5,
    big: i % 8 === 0
  };
});

// Occasional shooting star state (zero allocations)
const meteor = { on: false, x: 0, y: 0, vx: 0, vy: 0, age: 0, life: 0.7 };
let nextMeteorTimer = 10 + (1 - SKY_DARK) * 32 + Math.random() * 14;

// Precomputed shoreline cattail & reed clusters (organic grouping, zero per-frame alloc)
// xRatio: 0..1 of VW, yBase: 0..1 of VH, h: pixel height, lean: base curve, type: 'cattail'|'reed'|'grass'
const SHORE_PLANTS = [
  // Left shoreline - back clump (darker, taller depth)
  { x: 0.025, y: 0.56, h: 46, lean: -2, layer: 0, type: 'reed', ph: 0.2 },
  { x: 0.055, y: 0.55, h: 58, lean: 2,  layer: 0, type: 'cattail', ph: 0.9 },
  { x: 0.095, y: 0.57, h: 38, lean: 4,  layer: 0, type: 'reed', ph: 1.5 },
  { x: 0.130, y: 0.59, h: 32, lean: 5,  layer: 0, type: 'grass', ph: 2.1 },

  // Left shoreline - main foreground clump
  { x: 0.015, y: 0.65, h: 68, lean: 3,  layer: 1, type: 'cattail', ph: 0.5 },
  { x: 0.042, y: 0.66, h: 52, lean: -3, layer: 1, type: 'grass', ph: 1.1 },
  { x: 0.068, y: 0.67, h: 74, lean: 2,  layer: 1, type: 'cattail', ph: 1.8 },
  { x: 0.098, y: 0.66, h: 48, lean: 6,  layer: 1, type: 'reed', ph: 2.4 },
  { x: 0.125, y: 0.68, h: 36, lean: 5,  layer: 1, type: 'grass', ph: 0.7 },
  { x: 0.152, y: 0.67, h: 56, lean: 7,  layer: 1, type: 'cattail', ph: 3.1 },
  { x: 0.178, y: 0.68, h: 30, lean: 8,  layer: 1, type: 'grass', ph: 1.4 },

  // Right shoreline - back/far tuft (tucked clear of fishing rod)
  { x: 0.855, y: 0.53, h: 34, lean: -5, layer: 0, type: 'grass', ph: 0.8 },
  { x: 0.885, y: 0.52, h: 48, lean: -3, layer: 0, type: 'reed', ph: 1.6 },
  { x: 0.920, y: 0.53, h: 56, lean: -2, layer: 0, type: 'cattail', ph: 2.2 },
  { x: 0.955, y: 0.54, h: 40, lean: 1,  layer: 0, type: 'reed', ph: 2.9 },

  // Right shoreline - smaller foreground cluster
  { x: 0.895, y: 0.60, h: 44, lean: -6, layer: 1, type: 'grass', ph: 0.4 },
  { x: 0.928, y: 0.61, h: 62, lean: -3, layer: 1, type: 'cattail', ph: 1.3 },
  { x: 0.958, y: 0.60, h: 46, lean: -1, layer: 1, type: 'grass', ph: 2.0 },
  { x: 0.980, y: 0.62, h: 54, lean: -4, layer: 1, type: 'reed', ph: 2.7 }
];

function drawShorePlants(t) {
  if (lastPlantT < 0 || t - lastPlantT >= 0.125) {
    lastPlantT = t;
    renderShorePlants(t);
  }
  ctx.drawImage(plantCanvas, 0, 0);
}

function renderShorePlants(t) {
  plantCtx.clearRect(0, 0, plantCanvas.width, plantCanvas.height);
  const c = plantCtx;
  const moonLit = MOON_PHASE <= 1 ? 1 : MOON_PHASE === 2 ? 0.7 : 0.4;
  if (activeBg === 'valley') {
    // 계곡 앞쪽 물가: 이끼 낀 큰 겹바위 + 짧은 양치식물 + 맑은 물결 반짝임
    const bList = [
      [0, Math.floor(VH * 0.56), 34, 28],
      [26, Math.floor(VH * 0.62), 20, 18],
      [VW - 36, Math.floor(VH * 0.54), 36, 26],
      [VW - 50, Math.floor(VH * 0.60), 20, 16]
    ];
    for (const [bx, by, bw, bh] of bList) {
      c.fillStyle = '#0d1e24'; c.fillRect(bx, by + 4, bw, bh - 4); c.fillRect(bx + 3, by, bw - 6, 5);
      c.fillStyle = '#1b3d45'; c.fillRect(bx + 3, by + 1, bw - 9, 4); c.fillRect(bx + 2, by + 5, bw - 12, 5);
      c.fillStyle = '#2d7a6e'; c.fillRect(bx + 4, by + 1, Math.floor(bw * 0.48), 2);
      const gl = Math.floor(Math.sin(t * 1.1 + bx) * 2);
      c.fillStyle = moonLit > 0.6 ? '#7ef0dc' : '#3a8c82';
      c.fillRect(Math.max(0, bx - 2 + gl), by + bh, bw + 2, 1);
    }
    // 바위 틈 양치/이끼풀 (부들 없음!)
    for (const [fx, fy, lean] of [[12, Math.floor(VH * 0.56), 4], [24, Math.floor(VH * 0.57), 6], [VW - 20, Math.floor(VH * 0.54), -5], [VW - 30, Math.floor(VH * 0.55), -3]]) {
      const sw = Math.floor(Math.sin(t * 0.7 + fx) * 1.5);
      for (let s = 0; s < 14; s += 2) {
        const ox = Math.floor(((lean + sw) * s) / 14);
        c.fillStyle = s > 6 ? '#3fa38f' : '#1b594e';
        c.fillRect(fx + ox, fy - s, 2, 2);
        if (s > 3 && s % 4 === 0) c.fillRect(fx + ox + (lean > 0 ? 2 : -2), fy - s + 1, 2, 1);
      }
    }
    return;
  }
  if (activeBg === 'river') {
    // 강가 앞쪽 물가: 정갈한 강변 돌 석축 + 낮은 강변 억새풀 (부들 없음!)
    const syL = Math.floor(VH * 0.62), syR = Math.floor(VH * 0.58);
    c.fillStyle = '#0a1428'; c.fillRect(0, syL, 42, 18); c.fillRect(VW - 44, syR, 44, 18);
    c.fillStyle = '#192a48';
    for (let sx = 0; sx < 40; sx += 10) { c.fillRect(sx + 1, syL + 2, 8, 6); c.fillRect(sx + 4, syL + 10, 8, 6); }
    for (let sx = VW - 43; sx < VW; sx += 10) { c.fillRect(sx + 1, syR + 2, 8, 6); c.fillRect(sx - 2, syR + 10, 8, 6); }
    // 낮은 강변 억새
    for (const [gx, gy, h, ln] of [[8, syL, 26, 3], [18, syL, 32, 5], [29, syL, 22, 4], [VW - 12, syR, 28, -4], [VW - 24, syR, 24, -3], [VW - 34, syR, 20, -2]]) {
      const sw = Math.sin(t * 0.8 + gx) * 2.2;
      for (let s = 0; s < h; s += 2) {
        const k = s / h;
        const ox = Math.floor((ln + sw) * k * k);
        c.fillStyle = s > h * 0.7 ? '#8fa8d4' : '#2c4166';
        c.fillRect(gx + ox, gy - s, 1, 2);
      }
      c.fillStyle = '#cbd5e1';
      c.fillRect(gx + Math.floor(ln + sw), gy - h - 2, 2, 3);
    }
    return;
  }
  // Subtle shoreline dark water-edge shadow patches anchoring clusters (저수지 전용 부들·갈대)
  c.fillStyle = '#071a16';
  c.fillRect(0, Math.floor(VH * 0.55), Math.floor(VW * 0.15), 3);
  c.fillRect(0, Math.floor(VH * 0.65), Math.floor(VW * 0.20), 4);
  c.fillRect(Math.floor(VW * 0.84), Math.floor(VH * 0.52), Math.floor(VW * 0.16), 3);
  c.fillRect(Math.floor(VW * 0.88), Math.floor(VH * 0.60), Math.floor(VW * 0.12), 4);

  // Subtle moonlight water-line glints right beneath clusters
  c.fillStyle = moonLit > 0.6 ? '#2a564c' : '#1b3b34';
  const gl = Math.floor(Math.sin(t * 0.9) * 2);
  c.fillRect(2 + gl, Math.floor(VH * 0.675), 14, 1);
  c.fillRect(22 - gl, Math.floor(VH * 0.682), 10, 1);
  c.fillRect(Math.floor(VW * 0.90) + gl, Math.floor(VH * 0.618), 11, 1);

  for (let i = 0; i < SHORE_PLANTS.length; i++) {
    const p = SHORE_PLANTS[i];
    const bx = Math.floor(p.x * VW);
    const by = Math.floor(p.y * VH);
    const sway = Math.sin(t * (p.layer ? 0.62 : 0.48) + p.ph) * (p.layer ? 2.4 : 1.6);

    const stemCol = p.layer ? '#163c32' : '#0d2620';
    const hiCol = p.layer ? (moonLit > 0.6 ? '#326b58' : '#245243') : '#183d33';
    const step = p.layer ? 2 : 3;

    if (p.type === 'grass') {
      // Cluster of 3 curved grass blades fanning outward
      for (let b = -1; b <= 1; b++) {
        const bh = Math.floor(p.h * (b === 0 ? 1 : 0.72));
        const bLean = p.lean + b * 5;
        for (let s = 0; s < bh; s += 2) {
          const k = s / bh;
          const ox = Math.floor((bLean + sway) * k * k);
          const py = by - s;
          c.fillStyle = (s > bh * 0.55 && b === 0) ? hiCol : stemCol;
          c.fillRect(bx + ox, py, (s < 8 && b === 0) ? 2 : 1, 2);
        }
      }
      continue;
    }

    // Main curved stem (cattail or reed)
    let tipX = bx, tipY = by - p.h;
    for (let s = 0; s < p.h; s += step) {
      const k = s / p.h;
      const ox = Math.floor((p.lean + sway) * k * k);
      const px = bx + ox;
      const py = by - s;
      const w = (p.type === 'cattail' && s < 18) ? 2 : 1;
      c.fillStyle = stemCol;
      c.fillRect(px, py, w, step);
      if (p.layer && s > 10 && s < p.h - 10 && (s % 4 === 0)) {
        c.fillStyle = hiCol;
        c.fillRect(px, py, 1, 1);
      }
      if (s + step >= p.h) { tipX = px; tipY = py; }
    }

    // Flanking side leaves anchored low on the stem (classic 부들/갈대 silhouette)
    if (p.layer || p.type === 'cattail') {
      const lDir = p.lean >= 0 ? -1 : 1;
      const lh1 = Math.floor(p.h * 0.58);
      for (let s = 6; s < lh1; s += 2) {
        const k = (s - 6) / lh1;
        const ox = Math.floor(lDir * k * k * 9 + sway * k * 0.4);
        c.fillStyle = s > lh1 * 0.65 ? hiCol : stemCol;
        c.fillRect(bx + ox, by - s, 1, 2);
      }
      const lh2 = Math.floor(p.h * 0.44);
      for (let s = 4; s < lh2; s += 2) {
        const k = (s - 4) / lh2;
        const ox = Math.floor(-lDir * k * k * 7 + sway * k * 0.35);
        c.fillStyle = stemCol;
        c.fillRect(bx + ox, by - s, 1, 2);
      }
    }

    // Detailed pixel cattail head (부들 방망이 + 윗쪽 꽃대 촉)
    if (p.type === 'cattail') {
      const hx = tipX;
      const hy = tipY + 6;
      // Slender spike above head
      c.fillStyle = p.layer ? '#5a4932' : '#33291d';
      c.fillRect(hx, hy - 5, 1, 5);
      // Rounded cigar body (3-tone shading)
      c.fillStyle = '#362115';
      c.fillRect(hx - 1, hy + 1, 3, 9);
      c.fillRect(hx, hy, 1, 11);
      c.fillStyle = p.layer ? '#5f3c26' : '#4a2e1e';
      c.fillRect(hx, hy + 1, 2, 8);
      if (p.layer && moonLit > 0.5) {
        c.fillStyle = '#85583a';
        c.fillRect(hx, hy + 2, 1, 5);
      }
    } else if (p.type === 'reed') {
      // Feathery reed plume (갈대 이삭)
      c.fillStyle = p.layer ? '#5c6b5f' : '#36453c';
      c.fillRect(tipX, tipY - 3, 2, 4);
      c.fillRect(tipX + (p.lean >= 0 ? 1 : -1), tipY - 5, 2, 3);
      if (p.layer && moonLit > 0.5) {
        c.fillStyle = '#8da190';
        c.fillRect(tipX, tipY - 4, 1, 2);
      }
    }
  }
}

function renderStaticBg() {
  bgCanvas.width = VW;
  bgCanvas.height = VH;
  bgCtx.imageSmoothingEnabled = false;
  ridgeCanvas.width = VW;
  ridgeCanvas.height = horizonY + 8;
  ridgeCtx.imageSmoothingEnabled = false;
  ridgeCtx.clearRect(0, 0, ridgeCanvas.width, ridgeCanvas.height);
  plantCanvas.width = VW;
  plantCanvas.height = VH;
  plantCtx.imageSmoothingEnabled = false;
  lastPlantT = -1;

  // 6-band night sky + subtle pixel dithering (per-background palette)
  const bgMeta = curBgMeta();
  const bgSky = activeBg === 'pond'
    ? SKY_BANDS
    : [bgMeta.sky[0], bgMeta.sky[0], bgMeta.sky[1], bgMeta.sky[1], bgMeta.sky[2], bgMeta.sky[2]];
  skyBandH = Math.ceil(horizonY / bgSky.length);
  for (let i = 0; i < bgSky.length; i++) {
    const y0 = i * skyBandH;
    bgCtx.fillStyle = bgSky[i];
    bgCtx.fillRect(0, y0, VW, Math.min(horizonY - y0, skyBandH + 1));
    if (i > 0) {
      for (let x = (i % 2) * 2; x < VW; x += 4) bgCtx.fillRect(x, y0 - 1, 2, 1);
    }
  }
  bgMx = Math.floor(VW * MOON_START_X);

  // Far misty mountain ridge (on transparent ridge layer so moon sets behind it!)
  ridgeCtx.fillStyle = bgMeta.ridge1;
  for (let x = 0; x < VW; x += 2) {
    let r1;
    if (activeBg === 'valley') {
      const edge = Math.abs(x / VW - 0.5) * 2;
      r1 = Math.floor(18 + edge * edge * 42 + Math.abs(Math.sin(x * 0.055)) * 10 + Math.abs(Math.cos(x * 0.11)) * 5);
    } else if (activeBg === 'river') {
      r1 = Math.floor(7 + Math.abs(Math.sin(x * 0.02)) * 8 + Math.abs(Math.cos(x * 0.05)) * 3);
    } else {
      r1 = Math.floor(14 + Math.abs(Math.sin(x * 0.032)) * 18 + Math.abs(Math.cos(x * 0.075)) * 9);
    }
    ridgeCtx.fillRect(x, horizonY - r1, 2, r1);
  }
  // Near dark ridge + pine line
  ridgeCtx.fillStyle = bgMeta.ridge2;
  for (let x = 0; x < VW; x += 2) {
    let r2;
    if (activeBg === 'valley') {
      const edge = Math.abs(x / VW - 0.5) * 2;
      r2 = Math.floor(7 + edge * edge * 24 + (x % 8 === 0 ? 5 : 0));
    } else if (activeBg === 'river') {
      r2 = Math.floor(3 + Math.abs(Math.sin(x * 0.04)) * 4);
    } else {
      r2 = Math.floor(6 + Math.abs(Math.sin(x * 0.055 + 1.2)) * 11 + (x % 6 === 0 ? 4 : 0));
    }
    ridgeCtx.fillRect(x, horizonY - r2, 2, r2);
  }

  // Banded pixel water base with subtle pixel dithering!
  const wBands = bgMeta.water;
  const wh = Math.ceil((VH - horizonY) / wBands.length);
  for (let i = 0; i < wBands.length; i++) {
    const y0 = horizonY + i * wh;
    bgCtx.fillStyle = wBands[i];
    bgCtx.fillRect(0, y0, VW, Math.min(VH - y0, wh + 1));
    if (i > 0) {
      for (let x = (i % 2) * 2; x < VW; x += 4) bgCtx.fillRect(x, y0 - 1, 2, 1);
    }
  }

  // Background-specific high-craft pixel landmarks!
  if (activeBg === 'valley') {
    // 계곡: 양쪽 소나무 실루엣 + 비스듬히 흐르는 자연 2단 계곡 여울 + 이끼 낀 겹바위
    ridgeCtx.fillStyle = '#051518';
    for (const [px, ph] of [[18, 22], [32, 28], [164, 26], [178, 20]]) {
      const base = horizonY - 20;
      ridgeCtx.fillRect(px, base - ph, 2, ph);
      for (let k = 0; k < 4; k++) {
        const w = 4 + k * 2;
        ridgeCtx.fillRect(px - Math.floor(w / 2) + 1, base - ph + k * 4 + 2, w, 3);
      }
    }
    // 왼쪽 바위 절벽에서 우측 아래로 비스듬히 떨어지는 계단식 청정 물줄기 (가운데 일자 폭포 제거!)
    const lx = Math.floor(VW * 0.28);
    ridgeCtx.fillStyle = '#0f363b';
    ridgeCtx.fillRect(lx - 14, horizonY - 16, 28, 16);
    ridgeCtx.fillStyle = '#1b4f54';
    ridgeCtx.fillRect(lx - 11, horizonY - 14, 18, 6);
    // 1단 사선 물줄기
    ridgeCtx.fillStyle = '#5eead4';
    ridgeCtx.fillRect(lx + 4, horizonY - 12, 5, 4);
    ridgeCtx.fillRect(lx + 7, horizonY - 8, 6, 4);
    ridgeCtx.fillStyle = '#ccfbf1';
    ridgeCtx.fillRect(lx + 5, horizonY - 12, 2, 4);
    ridgeCtx.fillRect(lx + 8, horizonY - 8, 3, 4);
    // 2단 여울 확산
    ridgeCtx.fillStyle = '#99f6e4';
    ridgeCtx.fillRect(lx + 9, horizonY - 4, 9, 3);
    ridgeCtx.fillStyle = 'rgba(204,251,241,0.55)';
    ridgeCtx.fillRect(lx + 6, horizonY, 16, 2);
    ridgeCtx.fillRect(lx + 10, horizonY + 3, 10, 1);

    // 좌우 물가 이끼 낀 겹바위 도트
    const rocks = [
      [Math.floor(VW * 0.05), horizonY + 6, 22, 12],
      [Math.floor(VW * 0.14), horizonY + 13, 16, 8],
      [Math.floor(VW * 0.77), horizonY + 10, 24, 13],
      [Math.floor(VW * 0.71), horizonY + 17, 14, 7]
    ];
    for (const [rx, ry, rw, rh] of rocks) {
      ridgeCtx.fillStyle = '#0c262b';
      ridgeCtx.fillRect(rx, ry + 2, rw, rh - 2);
      ridgeCtx.fillRect(rx + 2, ry, rw - 4, 3);
      ridgeCtx.fillStyle = '#1b474d';
      ridgeCtx.fillRect(rx + 3, ry, rw - 7, 2);
      ridgeCtx.fillStyle = '#2d6a62'; // 이끼 하이라이트
      ridgeCtx.fillRect(rx + 4, ry + 1, Math.floor(rw * 0.45), 1);
      ridgeCtx.fillStyle = 'rgba(204,251,241,0.38)';
      ridgeCtx.fillRect(rx - 1, ry + rh, rw + 2, 1);
    }
    // 맑은 계곡 잔여울 물결
    bgCtx.fillStyle = 'rgba(153,246,228,0.22)';
    for (let x = 12; x < VW - 16; x += 26) {
      bgCtx.fillRect(x, horizonY + 26 + ((x * 7) % 34), 10, 1);
      bgCtx.fillRect(x + 6, horizonY + 32 + ((x * 5) % 28), 6, 1);
    }
  } else if (activeBg === 'river') {
    // 강가: 먼 도시 스카이라인 + 웅장한 주탑 2개 현수교 + 황금빛 수면 반사
    ridgeCtx.fillStyle = '#0d1936';
    for (const [bx, bw, bh] of [[10,8,12],[20,11,18],[33,7,10],[42,10,15],[146,12,16],[160,9,21],[171,13,13]]) {
      ridgeCtx.fillRect(bx, horizonY - bh, bw, bh);
      // 작은 창문 불빛
      ridgeCtx.fillStyle = '#fcd34d';
      for (let wy = horizonY - bh + 3; wy < horizonY - 3; wy += 4) {
        if ((wy + bx) % 3 !== 0) ridgeCtx.fillRect(bx + 2, wy, 1, 1);
        if (bw > 8 && (wy + bx) % 2 === 0) ridgeCtx.fillRect(bx + bw - 3, wy, 1, 1);
      }
      ridgeCtx.fillStyle = '#0d1936';
    }
    // 대교 상판 & 주탑 2개
    const by0 = horizonY - 8;
    ridgeCtx.fillStyle = '#09132a';
    ridgeCtx.fillRect(0, by0, VW, 2);
    const t1 = Math.floor(VW * 0.34), t2 = Math.floor(VW * 0.66);
    for (const tx of [t1, t2]) {
      ridgeCtx.fillStyle = '#182b52';
      ridgeCtx.fillRect(tx - 2, by0 - 20, 5, 29);
      ridgeCtx.fillStyle = '#264073';
      ridgeCtx.fillRect(tx - 1, by0 - 18, 2, 24);
      ridgeCtx.fillStyle = '#f87171'; // 항공장애등
      ridgeCtx.fillRect(tx, by0 - 21, 1, 1);
    }
    // 현수교 케이블 곡선
    ridgeCtx.fillStyle = '#36548a';
    for (let x = t1; x <= t2; x += 2) {
      const u = (x - t1) / Math.max(1, t2 - t1);
      const cy = Math.floor(by0 - 18 + Math.sin(u * Math.PI) * 14);
      ridgeCtx.fillRect(x, cy, 2, 1);
      if (x % 8 === 0) ridgeCtx.fillRect(x, cy + 1, 1, by0 - cy);
    }
    // 교량 황금 가로등 & 수면 세로 반사광
    for (let lx = 8; lx < VW; lx += 10) {
      ridgeCtx.fillStyle = '#fde68a';
      ridgeCtx.fillRect(lx, by0 - 1, 1, 1);
      if (lx % 20 === 8) {
        bgCtx.fillStyle = 'rgba(253,230,138,0.28)';
        bgCtx.fillRect(lx, horizonY + 2, 1, 10 + (lx % 7));
        bgCtx.fillStyle = 'rgba(253,230,138,0.14)';
        bgCtx.fillRect(lx - 1, horizonY + 14, 3, 2);
      }
    }
  } else {
    // 저수지: 좌우 소나무 실루엣 + 포근한 산골 민가 불빛 3개 & 물그림자
    ridgeCtx.fillStyle = '#041216';
    for (const [px, ph] of [[24, 18], [38, 22], [154, 20], [168, 15]]) {
      const base = horizonY - 12;
      ridgeCtx.fillRect(px, base - ph, 2, ph);
      for (let k = 0; k < 3; k++) {
        const w = 4 + k * 2;
        ridgeCtx.fillRect(px - Math.floor(w / 2) + 1, base - ph + k * 4 + 2, w, 3);
      }
    }
    for (const [hx, hy, hw] of [[Math.floor(VW * 0.60), horizonY - 9, 2], [Math.floor(VW * 0.635), horizonY - 8, 1], [Math.floor(VW * 0.66), horizonY - 9, 2]]) {
      ridgeCtx.fillStyle = '#ffd166';
      ridgeCtx.fillRect(hx, hy, hw, 2);
      bgCtx.fillStyle = 'rgba(255,209,102,0.34)';
      bgCtx.fillRect(hx, horizonY + 3, hw, 2);
      bgCtx.fillStyle = 'rgba(255,209,102,0.16)';
      bgCtx.fillRect(hx, horizonY + 7, 1, 4);
    }
  }
  renderMoonSprite(bgMeta.moonTint || '#fef3c7');
}

// 고퀄 도트 달 스프라이트 (오프스크린 캐시 — 3D 구체 명암 + 크레이터 + 곡선 위상 그림자)
function renderMoonSprite(tintHex) {
  const c = moonCtx;
  const W = 48, cx = 24, cy = 24, R = 13;
  c.clearRect(0, 0, W, W);
  const tr = parseInt(tintHex.slice(1, 3), 16) || 254;
  const tg = parseInt(tintHex.slice(3, 5), 16) || 243;
  const tb = parseInt(tintHex.slice(5, 7), 16) || 199;
  // 부드러운 3중 원형 달무리
  const gA = MOON_PHASE === 0 ? 0.16 : MOON_PHASE === 1 ? 0.13 : MOON_PHASE === 2 ? 0.10 : MOON_PHASE === 3 ? 0.08 : 0.05;
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const dx = x - cx, dy = y - cy;
      const d = Math.hypot(dx, dy);
      if (d <= R + 10 && d > R) {
        const a = d <= R + 3 ? gA * 1.6 : (d <= R + 6 ? gA : gA * 0.45);
        c.fillStyle = `rgba(${tr},${tg},${tb},${a.toFixed(2)})`;
        c.fillRect(x, y, 1, 1);
      }
    }
  }
  // 위상별 태양광 X 오프셋 (0=보름, 1=볼록, 2=반달, 3=초승, 4=그믐)
  const litCut = [99, 5.5, 0, -5.5, -9.2][MOON_PHASE];
  const craters = [[-4,-3,4.2],[4,2,3.4]];
  for (let y = -R; y <= R; y++) {
    for (let x = -R; x <= R; x++) {
      const d = Math.hypot(x, y);
      if (d > R) continue;
      // 곡선 위상 그림자 판별
      const rx = Math.sqrt(Math.max(0, R * R - y * y));
      const normX = rx > 0 ? (x / rx) : 0;
      const phaseEdge = MOON_PHASE === 0 ? 2 : (litCut / R);
      if (normX > phaseEdge) {
        // 아주 은은한 지구조(Earthshine) 어두운 면
        c.fillStyle = `rgba(${tr},${tg},${tb},0.06)`;
        c.fillRect(cx + x, cy + y, 1, 1);
        continue;
      }
      // 매끈한 진주빛 3D 구체 명암 + 가장자리 림라이트 (아주 옅은 달무리만 2곳!)
      const nz = Math.sqrt(Math.max(0, 1 - (d / R) * (d / R)));
      let shade = 0.84 + nz * 0.16;
      for (const [qx, qy, qr] of craters) {
        const cd = Math.hypot(x - qx, y - qy);
        if (cd < qr) shade -= (1 - cd / qr) * 0.045;
      }
      if (d > R - 1.3 && x < 2) shade = Math.min(1.04, shade + 0.06);
      shade = Math.max(0.76, Math.min(1.04, shade));
      const r = Math.min(255, Math.round(tr * shade));
      const g = Math.min(255, Math.round(tg * shade));
      const b = Math.min(255, Math.round(tb * shade));
      c.fillStyle = `rgb(${r},${g},${b})`;
      c.fillRect(cx + x, cy + y, 1, 1);
    }
  }
}

function resize() {
  VW = Math.max(200, Math.floor(window.innerWidth / PIX_SCALE));
  VH = Math.max(360, Math.floor(window.innerHeight / PIX_SCALE));
  world.width = VW;
  world.height = VH;
  ctx.imageSmoothingEnabled = false;
  pctx.imageSmoothingEnabled = false;
  horizonY = Math.floor(VH * 0.35);
  renderStaticBg();
}
window.addEventListener('resize', resize);
resize();

let mode = 'idle'; // idle | casting | retrieving | waiting | prebite | tease | strike | fighting
const NIGHT_CONDS = ['잔잔', '고요', '미풍', '물안개', '선선', '달밝음', '맑음', '살랑바람'];
const sessionTemp = 9 + Math.floor(Math.random() * 10); // 9~18°C
const sessionCond = NIGHT_CONDS[Math.floor(Math.random() * NIGHT_CONDS.length)];
clockVal.textContent = `${sessionTemp}°C · ${sessionCond}`;
let chumTimer = 0, waitTimer = 0, phaseTimer = 0;
let lastChumOn = false, lastChumSec = -1, lastFightBg = '', lastTenTxt = '', lastProgTxt = '';
let teaseLeft = 0;
let floatX = 0.48, floatY = 0.53, floatDisp = 0, floatTarget = 0;
let castProg = 0, retProg = 0;
let castPower = 0.5, castPowerDir = 1, chargeStartMs = 0, lastCastPower = 0.5;
let castLaunchX = 0.72, castLaunchY = 0.46, hooksetTimer = 0;
let targetFloatX = 0.48, targetFloatY = 0.53;
let retStartX = 0.48, retStartY = 0.53;
let activeFish = null, activeTrash = null;
let fightTargetMeta = null;
let tension = 0.3, fightProg = 0, holding = false;
let rodLiftSmooth = 0, rodPullSmooth = 0;
let overTimer = 0, slackTimer = 0, surgeState = 0, surgeTimer = 0, fishStyle = 'heavy';
let lastCue = '', lastCueCls = '';
let ripples = [];
let splashes = [];
let plopTextTimer = 0;
let biteTextTimer = 0;
let landTimer = 0;
// 대물 챔질 슬로모션 · 마이크로 히트스톱 (전설/상위 희귀 대물, 또는 개인 최고 기록 갱신 순간에만!)
const BIGCATCH_HITSTOP = 0.06;     // 0.06초 찰나 정지
const BIGCATCH_SLOWMO = 0.45;      // 0.45초 부드러운 슬로모션
const BIGCATCH_TIME_SCALE = 0.38;  // 슬로모션 최저 배속(0.38배)
const BIGCATCH_ZOOM = 0.04;        // 1.04배 살짝 줌 펀치
let hitStop = 0;                   // 남은 히트스톱(실시간 초)
let slowMo = 0;                    // 남은 슬로모션(실시간 초)
let slowMoTotal = 0;               // 슬로모션 전체 길이(이징 기준)
let slowMoFx = 0.5, slowMoFy = 0.5; // 줌 초점(찌/물보라 위치, 0..1)
let bigCatchReason = '';           // 마지막 발동 사유 ('legend' | 'rare_big' | 'record')
const fireflies = Array.from({ length: 9 }, (_, i) => ({
  x: 0.08 + ((i * 0.11) % 0.8),
  y: 0.16 + ((i * 0.05) % 0.2),
  ph: i * 1.3
}));

function setCue(txt, cls = '') {
  if (txt === lastCue && cls === lastCueCls) return;
  lastCue = txt; lastCueCls = cls;
  const watchMode = mode === 'waiting' || mode === 'tease' || mode === 'prebite' || mode === 'strike';
  if (pipNote) {
    pipNote.textContent = watchMode ? txt : '';
    pipNote.className = 'pip-note' + (cls ? ' ' + cls : '');
    pipNote.style.display = watchMode ? 'block' : 'none';
  }
  cueEl.textContent = watchMode ? '' : txt;
  cueEl.className = 'cue' + (cls ? ' ' + cls : '');
}
function updateLabels() {
  goldVal.textContent = gold.toLocaleString();
  document.getElementById('lblDepth').textContent = curDepths()[depthIdx].label;
  document.getElementById('lblHook').textContent = HOOKS[hookIdx].name;
  document.getElementById('lblHsize').textContent = `${hookSize}호`;
  const b = BAITS.find(x => x.id === activeBait) || BAITS[0];
  document.getElementById('lblBait').textContent = b.free ? b.name : `${b.name} ${baitQty[b.id]}`;
  document.getElementById('lblChemi').textContent = curChemis()[chemiIdx].name;
  chumQtyLbl.textContent = `${chumQty}회`;
  chumBtn.disabled = chumQty <= 0 || mode === 'fighting';
}
function updateMainBtn() {
  const sp = mainBtn.querySelector('span');
  const sm = mainBtn.querySelector('small');
  mainBtn.className = 'act-btn';
  if (mode === 'idle') {
    mainBtn.classList.add('primary');
    sp.textContent = '투척하기'; sm.textContent = '누르거나 탭해 힘 조절';
  } else if (mode === 'charging') {
    mainBtn.classList.add('primary');
    sp.textContent = '힘 맞춰 놓기!'; sm.textContent = '발앞 · 중간 · 멀리';
  } else if (mode === 'casting') {
    sp.textContent = '투척 중..'; sm.textContent = '슝~';
  } else if (mode === 'retrieving') {
    sp.textContent = '회수 중..'; sm.textContent = '감아들이는 중';
  } else if (mode === 'waiting') {
    sp.textContent = '회수 · 재투척'; sm.textContent = '탭해서 다시 던지기';
  } else if (mode === 'prebite' || mode === 'tease') {
    sp.textContent = '예신 중..'; sm.textContent = '잠시 대기!';
  } else if (mode === 'strike') {
    mainBtn.classList.add('strike');
    sp.textContent = '챔질!';
    sm.textContent = activeFish && activeFish.style === 'lift' ? '찌올림!' : '찌빨림!';
  } else if (mode === 'fighting') {
    mainBtn.classList.add('reel');
    sp.textContent = holding ? '당기는 중' : '꾹 눌러 제압';
    sm.textContent = holding ? '텐션 주의!' : '놓으면 풀림';
  }
}

function pickCatch() {
  // Distance zone: 0=발 앞(<0.34), 1=물 중간(0.34~0.68), 2=먼 포인트(>=0.68)
  const distZone = lastCastPower < 0.34 ? 0 : (lastCastPower < 0.68 ? 1 : 2);
  // Trash chance scales down naturally with chum + rod/line upgrades (min 4%)
  const gearTrashCut = Math.min(0.04, (rodLv + lineLv) * 0.006);
  const trashChance = Math.max(0.04, (chumTimer > 0 ? 0.07 : 0.13) - gearTrashCut);
  if (Math.random() < trashChance) {
    const tr = TRASH[Math.floor(Math.random() * TRASH.length)];
    return { isTrash: true, trash: tr };
  }
  const pool = FISH.filter(f => f.bg === activeBg);
  const weights = pool.map(f => {
    // Balanced depth, hook size, and bait weights (still meaningful, less extreme lock-out)
    let w = f.depths.includes(depthIdx) ? 3.8 : 0.28;
    w *= f.hooks.includes(hookSize) ? 3.2 : 0.30;
    w *= f.baits.includes(activeBait) ? 2.4 : 0.50;
    // Cast distance (비거리 포인트) weighting
    if (distZone === 0) {
      if (f.grade === '일반') w *= 1.60;
      else if (f.grade === '전설') w *= 0.45;
      if (f.max < 25) w *= 1.35;
    } else if (distZone === 1) {
      if (f.grade === '희귀') w *= 1.35;
      else if (f.grade === '전설') w *= 0.95;
    } else {
      if (f.grade === '일반') w *= 0.45;
      else if (f.grade === '희귀') w *= 1.30;
      else if (f.grade === '전설') w *= 1.90;
    }
    w *= (0.78 + Math.random() * 0.55);
    if (activeBait === 'corn' && f.grade === '일반' && f.max < 20) w *= 0.18;
    if (hookIdx === 2 && f.grade !== '일반') w *= 1.5;
    if (hookIdx === 0 && f.grade === '일반') w *= 1.25;
    if (chumTimer > 0 && f.grade !== '일반') w *= 1.8;
    // Rod & line gear progression
    if (f.grade === '희귀') w *= (1 + rodLv * 0.08 + lineLv * 0.05);
    if (f.grade === '전설') w *= (0.45 + rodLv * 0.14) * (1 + lineLv * 0.09);
    // Gentle boost for undiscovered dex species
    if (!dexMap[f.id]) w *= 1.25;
    return w;
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total, picked = pool[0];
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i]; if (r <= 0) { picked = pool[i]; break; }
  }
  const tBase = Math.random() < 0.14 ? 0.78 + Math.random() * 0.22 : Math.random() * 0.82;
  const snackBonus = (activeSnack === 'snack' && snackTimer > 0) ? 0.08 : 0;
  const distSizeBonus = distZone === 2 ? 0.08 : (distZone === 0 ? -0.05 : 0);
  const t = Math.max(0, Math.min(1, tBase + snackBonus + distSizeBonus + (hookSize === 3 ? 0.12 : (hookSize === 1 ? -0.1 : 0))));
  const cm = Number((picked.min + (picked.max - picked.min) * t).toFixed(1));
  const midCm = (picked.min + picked.max) / 2;
  const kg = Number(Math.max(0.02, picked.kg * Math.pow(cm / midCm, 2.95)).toFixed(2));
  const priceMult = 0.8 + Math.pow(cm / midCm, 1.35) * 0.45 + (picked.id === 'bungeo' && cm >= 30 ? 0.4 : 0);
  return { isTrash: false, fish: { ...picked, cm, kg, sellPrice: Math.round(picked.price * priceMult) } };
}

function addRipple(nx, ny, col) {
  if (ripples.length > 8) ripples.shift();
  ripples.push({ x: nx, y: ny, r: 2, a: 1, col: col || curChemis()[chemiIdx].color });
}
function spawnSplash(nx, ny) {
  if (window.ResvAudio) ResvAudio.play('plop');
  plopTextTimer = 0.55;
  addRipple(nx, ny, '#e6f2ec');
  setTimeout(() => { if (mode === 'waiting') addRipple(nx, ny, curChemis()[chemiIdx].color); }, 160);
  for (let i = 0; i < 10; i++) {
    if (splashes.length > 14) splashes.shift();
    const ang = -Math.PI * (0.18 + Math.random() * 0.64);
    const spd = 16 + Math.random() * 24;
    splashes.push({
      x: nx * VW, y: ny * VH,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      life: 0.35 + Math.random() * 0.2
    });
  }
}
function consumeBait() {
  if (activeBait === 'worm') return;
  baitQty[activeBait] = Math.max(0, baitQty[activeBait] - 1);
  saveKey(LS.bqty(activeBait), baitQty[activeBait]);
  if (baitQty[activeBait] <= 0) {
    activeBait = 'worm'; saveKey(LS.bait, 'worm');
    showToast('미끼 소진 > 지렁이 자동 장착');
  }
  updateLabels();
}
function startCharging() {
  mode = 'charging';
  castPower = 0.1;
  castPowerDir = 1;
  chargeStartMs = performance.now();
  pipWrap.classList.add('hidden');
  setCue('힘 조절! 떼거나 다시 눌러 던지세요');
  updateMainBtn();
}
function castFloat(power = 0.5) {
  const p = Math.max(0, Math.min(1, power));
  lastCastPower = p;
  // 0.0 -> 발 앞(0.63), 0.5 -> 물 중간(0.53), 1.0 -> 먼 포인트(0.43)
  targetFloatY = 0.63 - p * 0.20;
  targetFloatX = 0.52 - p * 0.10 + (Math.random() - 0.5) * 0.08;
  floatX = 0.72;
  floatY = 0.46;
  castProg = 0;
  floatDisp = 0; floatTarget = 0;
  mode = 'casting'; activeFish = null; activeTrash = null;
  if (window.ResvAudio) ResvAudio.play('cast');
  pipWrap.classList.add('hidden');
  const distLbl = p < 0.34 ? '발 앞' : (p < 0.68 ? '물 중간' : '먼 포인트');
  setCue(`휘릭! ${distLbl}로 던집니다!`);
  updateMainBtn();
}

function retrieveFloat() {
  retStartX = floatX;
  retStartY = floatY;
  retProg = 0;
  mode = 'retrieving';
  holding = false;
  pipWrap.classList.add('hidden');
  setCue('채비를 감아들이는 중...');
  addRipple(floatX, floatY, '#7fd6b8');
  updateMainBtn();
}
function getFishPersonality(f) {
  let h = 0;
  for (let i = 0; i < f.id.length; i++) h = (h * 31 + f.id.charCodeAt(i)) % 97;
  const styles = ['dash', 'heavy', 'tricky'];
  const trait = styles[h % 3];
  const sizeRatio = Math.max(0, Math.min(1, (f.cm - f.min) / Math.max(1, f.max - f.min)));
  const gradeMult = f.grade === '전설' ? 1.55 : (f.grade === '희귀' ? 1.25 : 0.85);
  return {
    trait,
    sizeRatio,
    resistMult: (trait === 'heavy' ? 1.28 : 1.0) * gradeMult * (0.85 + sizeRatio * 0.45),
    runSpeed: (trait === 'dash' ? 1.42 : 1.0) * gradeMult * (0.75 + sizeRatio * 0.55)
  };
}

// 대물 챔질 연출 판정: 전설/신화 등급, 상위 희귀 대물(최대 크기의 80% 이상 & 1kg 이상), 또는 개인 최고 크기 기록 갱신
function getBigCatchFx(f) {
  if (!f) return '';
  if (f.grade === '전설' || f.grade === '신화') return 'legend';
  const sizeRatio = Math.max(0, Math.min(1, (f.cm - f.min) / Math.max(1, f.max - f.min)));
  if (f.grade === '희귀' && sizeRatio >= 0.8 && f.kg >= 1.0) return 'rare_big';
  const prev = dexMap[f.id];
  if (prev && f.cm > prev.bestCm) return 'record';
  return '';
}
function startBigCatchFx(reason) {
  bigCatchReason = reason || '';
  hitStop = BIGCATCH_HITSTOP;
  slowMo = BIGCATCH_SLOWMO;
  slowMoTotal = BIGCATCH_SLOWMO;
  slowMoFx = Math.max(0, Math.min(1, floatX));
  slowMoFy = Math.max(0, Math.min(1, floatY));
}

function resetIdle(msg, cls) {
  mode = 'idle'; holding = false; activeFish = null; activeTrash = null; fightTargetMeta = null;
  floatDisp = 0; floatTarget = 0; rodLiftSmooth = 0; rodPullSmooth = 0;
  hooksetTimer = 0;
  hitStop = 0; slowMo = 0; slowMoTotal = 0;
  overTimer = 0; slackTimer = 0; surgeState = 0; surgeTimer = 0;
  fightBar.classList.remove('on');
  pipWrap.classList.add('hidden');
  setCue(msg || '수심과 미끼를 맞춰 던져 보세요', cls || '');
  updateLabels(); updateMainBtn();
}


function landTrash() {
  const tr = activeTrash;
  consumeBait();
  const fine = Math.min(gold, tr.penalty);
  saveGold(gold - fine);
  document.getElementById('resHeader').textContent = '[앗! 저수지 쓰레기]';
  document.getElementById('resArt').innerHTML = pixelTrashSvg(tr);
  document.getElementById('resTitle').textContent = tr.name;
  document.getElementById('resSub').textContent = tr.desc;
  document.getElementById('resLbl1').textContent = '정비 비용';
  document.getElementById('resPrice').textContent = fine > 0 ? `-${fine}G` : '0G';
  document.getElementById('resLbl2').textContent = '저수지 상태';
  document.getElementById('resBest').textContent = '청소됨!';
  document.getElementById('resultModal').classList.add('open');
  resetIdle(`${tr.name} 수거! 다음엔 대물 기원!`, 'warn');
}
function landFish() {
  const f = activeFish;
  consumeBait();
  saveGold(gold + f.sellPrice);
  const prev = dexMap[f.id];
  const isNew = !prev;
  const bestCm = prev ? Math.max(prev.bestCm, f.cm) : f.cm;
  const count = (prev ? prev.count : 0) + 1;
  dexMap[f.id] = { count, bestCm };
  saveKey(LS.dex(f.id), JSON.stringify(dexMap[f.id]));
  document.getElementById('resHeader').textContent = isNew ? '[신규 도감 등록!]' : '[조과 확인]';
  const artScale = (0.78 + Math.max(0, Math.min(1, (f.cm - f.min) / Math.max(1, f.max - f.min))) * 0.42).toFixed(2);
  document.getElementById('resArt').innerHTML = `<div style="transform:scale(${artScale});display:inline-flex;">${pixelFishSvg(f)}</div>`;
  document.getElementById('resTitle').textContent = f.name + (f.id === 'bungeo' && f.cm >= 30 ? ' (월척)' : '');
  document.getElementById('resSub').textContent = `${f.cm}cm · ${f.kg}kg · ${f.style === 'lift' ? '찌올림' : '찌빨림'}`;
  document.getElementById('resLbl1').textContent = '획득 골드';
  document.getElementById('resPrice').textContent = `+${f.sellPrice.toLocaleString()}G`;
  document.getElementById('resLbl2').textContent = '최고 기록';
  document.getElementById('resBest').textContent = `${bestCm}cm (${count}마리)`;
  document.getElementById('resultModal').classList.add('open');
  resetIdle(`${f.name} ${f.cm}cm! (+${f.sellPrice}G)`, 'good');
}

function handleMainDown() {
  if (mode === 'idle') startCharging();
  else if (mode === 'charging') castFloat(castPower);
  else if (mode === 'waiting') retrieveFloat();
  else if (mode === 'casting' || mode === 'retrieving') return;
  else if (mode === 'landing') { if (activeTrash) landTrash(); else landFish(); }
  else if (mode === 'prebite' || mode === 'tease') { consumeBait(); resetIdle('헛챔질! 간보기였어요', 'warn'); }
  else if (mode === 'strike') {
    hooksetTimer = 0.42;
    if (activeTrash) {
      // Gentle dead-weight snag feel — slightly stubborn, never a furious boss fight!
      const fakeKg = Number((0.45 + Math.random() * 0.90).toFixed(2));
      fightTargetMeta = {
        id: 'unknown_' + activeTrash.id,
        name: '묵직한 무언가',
        grade: '일반',
        min: 15, max: 38, cm: 18 + Math.round(Math.random() * 20),
        kg: fakeKg,
        traitOverride: 'heavy'
      };
    } else {
      fightTargetMeta = activeFish;
    }
    mode = 'fighting'; holding = true; tension = 0.28; fightProg = 0.1;
    pipWrap.classList.add('hidden');
    if (window.ResvAudio) ResvAudio.play('bite');
    biteTextTimer = 0.95;
    overTimer = 0; slackTimer = 0; surgeState = 0; surgeTimer = 2.4 + Math.random() * 1.6;
    fishStyle = fightTargetMeta.traitOverride || getFishPersonality(fightTargetMeta).trait;
    pipState.textContent = '히트!'; fightBar.classList.add('on');
    const overgear = fightTargetMeta.kg > (curRods()[rodLv] || RODS[0]).maxKg * 1.15;
    setCue(overgear ? `대물이다! 장비가 버거워요!!` : `히트! 정체불명의 힘싸움!`, overgear ? 'warn' : 'good');
    addRipple(floatX, floatY, '#ffd166'); updateMainBtn();
    // 대물 슬로모션 · 마이크로 히트스톱: 전설/상위 희귀 대물, 또는 개인 최고 기록 갱신 챔질 순간에만!
    if (!activeTrash && activeFish) {
      const fxReason = getBigCatchFx(activeFish);
      if (fxReason) startBigCatchFx(fxReason);
    }
  } else if (mode === 'fighting') { holding = true; updateMainBtn(); }
}
function handleMainUp() {
  if (mode === 'charging' && (performance.now() - chargeStartMs) >= 160) castFloat(castPower);
  else if (mode === 'fighting') { holding = false; updateMainBtn(); }
}
mainBtn.addEventListener('pointerdown', e => { e.preventDefault(); handleMainDown(); });
world.addEventListener('pointerdown', e => { e.preventDefault(); handleMainDown(); });
window.addEventListener('pointerup', handleMainUp);
window.addEventListener('pointercancel', handleMainUp);

chumBtn.addEventListener('click', () => {
  if (chumQty <= 0) { showToast('상점에서 밑밥을 구매하세요'); return; }
  chumQty -= 1; saveKey(LS.chum, chumQty);
  chumTimer = Math.min(240, chumTimer + 120);
  if (mode === 'waiting') waitTimer = Math.max(1.2, waitTimer * 0.5);
  addRipple(floatX, floatY, '#a7f3d0');
  showToast('밑밥 투척! 집어 2분'); updateLabels();
});

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => closeModal(btn.dataset.close)));
document.getElementById('resOkBtn').addEventListener('click', () => closeModal('resultModal'));
document.getElementById('rigBtn').addEventListener('click', () => {
  if (mode !== 'idle') { showToast('채비를 회수한 뒤 바꿀 수 있어요!'); return; }
  renderRig(); openModal('rigModal');
});
document.getElementById('shopBtn').addEventListener('click', () => { renderShop('bait'); openModal('shopModal'); });
document.getElementById('dexBtn').addEventListener('click', () => { renderDex(); openModal('dexModal'); });

const rigCanvas = document.getElementById('rigCanvas');
const rctx = rigCanvas ? rigCanvas.getContext('2d', { alpha: false }) : null;
let rigDragTarget = null; // 'depth' | 'hook' | null

function drawChemiShape(c, x, y, ch, sc, bgId, showCore) {
  c.fillStyle = ch.dim;
  if (bgId === 'valley') {
    // 계곡: 다이아/마름모형 케미
    c.fillRect(x - 3 * sc, y - 5 * sc, 6 * sc, 4 * sc);
    c.fillRect(x - 1 * sc, y - 7 * sc, 2 * sc, 8 * sc);
    c.fillStyle = ch.color;
    c.fillRect(x - 2 * sc, y - 4 * sc, 4 * sc, 2 * sc);
    c.fillRect(x - 1 * sc, y - 6 * sc, 2 * sc, 6 * sc);
    if (showCore) { c.fillStyle = '#fff'; c.fillRect(x - sc * 0.5, y - 4 * sc, Math.max(1, sc), Math.max(1, sc)); }
  } else if (bgId === 'river') {
    // 강가: 십자/쌍발 전자케미
    c.fillRect(x - 4 * sc, y - 5 * sc, 8 * sc, 2 * sc);
    c.fillRect(x - 2 * sc, y - 7 * sc, 4 * sc, 7 * sc);
    c.fillStyle = ch.color;
    c.fillRect(x - 3 * sc, y - 4 * sc, 6 * sc, 2 * sc);
    c.fillRect(x - 1 * sc, y - 6 * sc, 2 * sc, 6 * sc);
    if (showCore) { c.fillStyle = '#fff'; c.fillRect(x - 2 * sc, y - 4 * sc, Math.max(1, sc), Math.max(1, sc)); c.fillRect(x + sc, y - 4 * sc, Math.max(1, sc), Math.max(1, sc)); }
  } else {
    // 저수지: 기본 슬림 일자 막대 케미
    c.fillRect(x - 2 * sc, y - 8 * sc, 5 * sc, 6 * sc);
    c.fillStyle = ch.color;
    c.fillRect(x - 1 * sc, y - 9 * sc, 3 * sc, 6 * sc);
    if (showCore) { c.fillStyle = '#fff'; c.fillRect(x, y - 7 * sc, Math.max(1, sc), Math.max(1, 3 * sc)); }
  }
}

function drawRigDiagram() {
  if (!rctx) return;
  rctx.imageSmoothingEnabled = false;
  const rw = 320, rh = 236, wy = 56, botY = 202;
  const splitX = 198;

  // Night sky above water
  rctx.fillStyle = '#071720'; rctx.fillRect(0, 0, rw, wy);

  // Depth bands (left area: 0 ~ splitX)
  const bandTops = [wy, wy + 36, wy + 72, wy + 108];
  const bandHeights = [36, 36, 36, botY - (wy + 108)];
  const bandBaseColors = ['#0f3038', '#0b252d', '#081b22', '#051318'];
  for (let i = 0; i < 4; i++) {
    rctx.fillStyle = i === depthIdx ? '#16453f' : bandBaseColors[i];
    rctx.fillRect(0, bandTops[i], splitX, bandHeights[i]);
    if (i === depthIdx) {
      rctx.fillStyle = 'rgba(62,255,158,0.22)';
      rctx.fillRect(0, bandTops[i], splitX, bandHeights[i]);
      rctx.fillStyle = '#3eff9e';
      rctx.fillRect(0, bandTops[i], splitX, 1);
      rctx.fillRect(0, bandTops[i] + bandHeights[i] - 1, splitX, 1);
    }
    // Depth band label on left
    rctx.fillStyle = i === depthIdx ? '#eafff4' : 'rgba(180,230,210,0.6)';
    rctx.font = 'bold 10px monospace';
    rctx.fillText(curDepths()[i].label, 8, bandTops[i] + Math.floor(bandHeights[i] / 2) + 4);
  }

  // Right area background (바늘 위치)
  rctx.fillStyle = '#061920';
  rctx.fillRect(splitX, wy, rw - splitX, botY - wy);

  // Divider line between left (수심) and right (바늘)
  rctx.fillStyle = 'rgba(127,214,184,0.45)';
  rctx.fillRect(splitX, 0, 1, botY);

  // Reservoir bottom mud & rocks
  rctx.fillStyle = '#241e18'; rctx.fillRect(0, botY, rw, rh - botY);
  rctx.fillStyle = '#382f26';
  for (let x = 0; x < rw; x += 16) rctx.fillRect(x, botY, 10, 5);
  rctx.fillStyle = '#181410';
  for (let x = 8; x < rw; x += 32) rctx.fillRect(x, botY + 10, 14, 5);

  // Pixel aquatic weeds on left bottom edge
  rctx.fillStyle = '#144234';
  for (let i = 0; i < 3; i++) {
    const wx = 44 + i * 16;
    const wh = 26 + (i % 2) * 18;
    rctx.fillRect(wx, botY - wh, 3, wh);
    rctx.fillRect(wx - 4, botY - wh + 8, 4, 3);
    rctx.fillRect(wx + 3, botY - wh + 16, 4, 3);
  }

  // Water surface line
  rctx.fillStyle = '#7fd6b8';
  for (let x = 0; x < rw; x += 6) rctx.fillRect(x, wy, 4, 2);

  // Left rig: ALWAYS moves visually to the selected depthIdx!
  const fx = 114;
  const sinkerY = bandTops[depthIdx] + Math.floor(bandHeights[depthIdx] / 2) - 4;
  const ch = curChemis()[chemiIdx];

  // Vertical line (원줄) from surface float down to sinker (synced with lineLv spool color)
  const rigLineCol = lineLv === 3 ? '#3eff9e' : (lineLv === 2 ? '#ffd166' : (lineLv === 1 ? '#67e8f9' : '#cbd5e1'));
  rctx.fillStyle = rigLineCol;
  rctx.fillRect(fx, wy - 24, 2, sinkerY - (wy - 24));

  // Leader (목줄) & hook on left rig
  const leftHookY = hookIdx === 0 ? Math.min(botY - 8, sinkerY + 16) : (hookIdx === 1 ? Math.min(botY - 3, sinkerY + 18) : botY - 2);
  rctx.fillStyle = '#e6f2ec';
  if (hookIdx === 2) {
    rctx.fillRect(fx, sinkerY + 5, 2, Math.max(0, botY - (sinkerY + 5)));
    rctx.fillRect(fx, botY - 3, 22, 2);
  } else {
    rctx.fillRect(fx, sinkerY + 5, 2, Math.max(6, leftHookY - (sinkerY + 5)));
  }
  const lhx = hookIdx === 2 ? fx + 22 : fx;
  const lhy = hookIdx === 2 ? botY - 4 : leftHookY;

  // Slender Korean stick float (막대찌) + glowing chem-light at surface
  rctx.fillStyle = ch.dim; rctx.fillRect(fx - 7, wy - 30, 15, 18);
  drawChemiShape(rctx, fx, wy - 14, ch, 2, activeBg, true);
  // Thin striped stick shaft (no fat oval body!)
  rctx.fillStyle = '#e6f2ec'; rctx.fillRect(fx - 1, wy - 14, 3, 28);
  rctx.fillStyle = '#ff5c6c'; rctx.fillRect(fx - 1, wy - 12, 3, 4);
  rctx.fillStyle = '#1e293b'; rctx.fillRect(fx - 1, wy - 8, 3, 2);
  rctx.fillStyle = '#ffd166'; rctx.fillRect(fx - 1, wy - 6, 3, 4);
  rctx.fillStyle = '#1e293b'; rctx.fillRect(fx - 1, wy - 2, 3, 2);
  rctx.fillStyle = '#be123c'; rctx.fillRect(fx - 2, wy + 2, 5, 14);
  rctx.fillStyle = '#ffd166'; rctx.fillRect(fx - 2, wy + 8, 5, 2);
  rctx.fillStyle = '#cbd5e1'; rctx.fillRect(fx, wy + 16, 1, 8);

  // Sinker handle (always moves with depth!)
  rctx.fillStyle = rigDragTarget === 'depth' ? '#3eff9e' : '#64748b';
  rctx.fillRect(fx - 14, sinkerY - 5, 30, 12);
  rctx.fillStyle = '#e2e8f0';
  rctx.fillRect(fx - 4, sinkerY - 3, 10, 8);
  rctx.fillStyle = '#3eff9e';
  rctx.font = 'bold 10px monospace';
  rctx.fillText('▲▼', fx + 22, sinkerY + 4);

  // Hook + Bait pixel icon on left (physically scales with hookSize 1호/2호/3호!)
  const hScale = hookSize === 1 ? 1 : (hookSize === 2 ? 2 : 3);
  rctx.fillStyle = '#f1f5f9';
  rctx.fillRect(lhx - 1, lhy - 2, 2, 4 + hScale * 2);
  rctx.fillRect(lhx - 1, lhy + hScale * 2, 4 + hScale * 2, 2);
  const baitCol = activeBait === 'gluten' ? '#f8fafc' : (activeBait === 'fishmeal' ? '#b08968' : (activeBait === 'feed' ? '#7c5333' : (activeBait === 'corn' ? '#facc15' : (activeBait === 'krill' ? '#fb7185' : '#a35449'))));
  rctx.fillStyle = baitCol;
  if (activeBait === 'worm') {
    rctx.fillRect(lhx + 2, lhy + 1, 7 + hScale, 2); rctx.fillRect(lhx + 7 + hScale, lhy + 3, 4, 2);
  } else {
    rctx.fillRect(lhx + 2, lhy - 1, 5 + hScale, 4 + Math.floor(hScale * 0.7));
  }

  // Right column: 3 unmistakable tappable visual cards for hook position!
  const hNames = ['띄우기', '바닥닿게', '바닥안착'];
  const hTops = [wy + 6, wy + 54, wy + 102];
  const hH = 40;
  for (let i = 0; i < 3; i++) {
    const sel = i === hookIdx;
    const rx = splitX + 8, ry = hTops[i], rwid = rw - splitX - 16;
    rctx.fillStyle = sel ? '#16453f' : '#0b2229';
    rctx.fillRect(rx, ry, rwid, hH);
    rctx.strokeStyle = sel ? '#3eff9e' : '#2a5a56';
    rctx.lineWidth = sel ? 2 : 1;
    rctx.strokeRect(rx + 0.5, ry + 0.5, rwid - 1, hH - 1);

    // Mini floor + line + hook diagram inside each button!
    const dx = rx + 20, floorY = ry + 32;
    rctx.fillStyle = '#5c4b39'; rctx.fillRect(dx - 12, floorY, 24, 2);
    rctx.fillStyle = rigLineCol; rctx.fillRect(dx, ry + 8, 2, i === 0 ? 12 : (i === 1 ? 20 : 23));
    rctx.fillStyle = baitCol;
    if (i === 0) {
      rctx.fillRect(dx - 2, ry + 18, 6, 5); // floating above floor
    } else if (i === 1) {
      rctx.fillRect(dx - 2, floorY - 5, 6, 5); // barely touching floor
    } else {
      rctx.fillStyle = '#e6f2ec'; rctx.fillRect(dx, floorY - 2, 10, 2);
      rctx.fillStyle = baitCol; rctx.fillRect(dx + 8, floorY - 5, 6, 5); // resting flat on floor
    }

    rctx.fillStyle = sel ? '#eafff4' : '#b7d4c8';
    rctx.font = 'bold 11px monospace';
    rctx.fillText(hNames[i], rx + 40, ry + 24);
  }

  // Clear section headers at top
  rctx.fillStyle = '#3eff9e';
  rctx.font = 'bold 11px monospace';
  rctx.fillText('① 수심 (드래그)', 10, 20);
  rctx.fillText('② 바늘 위치 (탭)', splitX + 10, 20);

  // Selected depth species hint in bottom bar
  rctx.fillStyle = '#ffd166';
  rctx.font = 'bold 10px monospace';
  const dd = curDepths()[depthIdx];
  rctx.fillText(`${dd.label} ${dd.name} · ${dd.desc}`, 10, rh - 12);

  const rd = document.getElementById('rigDepthRead');
  const rhEl = document.getElementById('rigHookRead');
  if (rd) rd.textContent = `수심 ${dd.label} (${dd.name})`;
  if (rhEl) rhEl.textContent = `바늘: ${HOOKS[hookIdx].name} · ${hookSize}호`;
}

if (rigCanvas) {
  function applyRigPointer(e) {
    const rect = rigCanvas.getBoundingClientRect();
    const y = (e.clientY - rect.top) * (236 / rect.height);
    const x = (e.clientX - rect.left) * (320 / rect.width);
    if (x >= 198) {
      const nextHook = y < 108 ? 0 : (y < 156 ? 1 : 2);
      if (nextHook !== hookIdx) { hookIdx = nextHook; saveKey(LS.hook, hookIdx); updateLabels(); }
      rigDragTarget = 'hook';
    } else {
      const nextDepth = y < 92 ? 0 : (y < 128 ? 1 : (y < 164 ? 2 : 3));
      if (nextDepth !== depthIdx) { depthIdx = nextDepth; saveKey(LS.depth, depthIdx); updateLabels(); updateMainBtn(); }
      rigDragTarget = 'depth';
    }
    drawRigDiagram();
  }
  rigCanvas.addEventListener('pointerdown', e => { e.preventDefault(); applyRigPointer(e); });
  rigCanvas.addEventListener('pointermove', e => { if (rigDragTarget === 'depth') { e.preventDefault(); applyRigPointer(e); } });
  window.addEventListener('pointerup', () => { if (rigDragTarget) { rigDragTarget = null; drawRigDiagram(); } });
}

function renderRig() {
  drawRigDiagram();

  const hsBox = document.getElementById('hookSizeOpts');
  if (hsBox) {
    hsBox.innerHTML = HOOK_SIZES.map(h => `<button class="opt-btn ${hookSize === h.id ? 'selected' : ''}" data-hsize="${h.id}" type="button"><b>${h.name}</b><span>${h.id === 1 ? '소형어' : (h.id === 2 ? '중형 만능' : '대물 전용')}</span></button>`).join('');
    hsBox.querySelectorAll('[data-hsize]').forEach(b => b.onclick = () => {
      hookSize = Number(b.dataset.hsize); saveKey(LS.hsize, hookSize); updateLabels(); renderRig();
    });
  }

  const cBox = document.getElementById('chemiOpts');
  cBox.innerHTML = curChemis().map(c => `<button class="opt-btn ${chemiIdx === c.id ? 'selected' : ''}" data-chemi="${c.id}" type="button"><b style="color:${c.color}">■ ${c.name}</b><span>케미 색</span></button>`).join('');
  cBox.querySelectorAll('[data-chemi]').forEach(b => b.onclick = () => { chemiIdx = Number(b.dataset.chemi); saveKey(LS.chemi, chemiIdx); updateLabels(); renderRig(); });

  const bBox = document.getElementById('baitOpts');
  bBox.innerHTML = BAITS.map(b => {
    const q = b.free ? '무제한' : `${baitQty[b.id]}개`;
    const dis = !b.free && baitQty[b.id] <= 0;
    return `<button class="opt-btn ${activeBait === b.id ? 'selected' : ''}" data-bait="${b.id}" ${dis ? 'disabled style="opacity:.45"' : ''} type="button"><b>${b.name} (${q})</b><span>${b.desc}</span></button>`;
  }).join('');
  bBox.querySelectorAll('[data-bait]').forEach(b => b.onclick = () => { activeBait = b.dataset.bait; saveKey(LS.bait, activeBait); updateLabels(); renderRig(); });
}

document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.tab-btn').forEach(t => t.classList.toggle('active', t === btn));
  renderShop(btn.dataset.tab);
}));
function renderShop(tab) {
  const body = document.getElementById('shopBody');
  if (tab === 'bait') {
    body.innerHTML = `<div class="item-card" style="gap:10px;"><div style="flex:0 0 40px;height:40px;display:flex;align-items:center;justify-content:center;background:#071920;border:1px solid var(--line);">${pixelBaitSvg('chum')}</div><div class="item-info"><div class="item-name">밑밥 (집어제) 5회</div><div class="item-desc">보유 ${chumQty}회 · 입질↑ 대물↑</div></div><button class="buy-btn" data-buy-chum="1" type="button">45G</button></div>` +
      BAITS.filter(b => !b.free).map(b => `<div class="item-card" style="gap:10px;"><div style="flex:0 0 40px;height:40px;display:flex;align-items:center;justify-content:center;background:#071920;border:1px solid var(--line);">${pixelBaitSvg(b.id)}</div><div class="item-info"><div class="item-name">${b.name} 20개</div><div class="item-desc">보유 ${baitQty[b.id]}개 · ${b.desc}</div></div><button class="buy-btn" data-buy-bait="${b.id}" type="button">${b.price}G</button></div>`).join('');
    body.querySelector('[data-buy-chum]').onclick = () => {
      if (gold < 45) { showToast('골드 부족!'); return; }
      saveGold(gold - 45); chumQty += 5; saveKey(LS.chum, chumQty);
      showToast('밑밥 5회 구매!'); updateLabels(); renderShop('bait');
    };
    body.querySelectorAll('[data-buy-bait]').forEach(btn => btn.onclick = () => {
      const b = BAITS.find(x => x.id === btn.dataset.buyBait);
      if (gold < b.price) { showToast('골드 부족!'); return; }
      saveGold(gold - b.price); baitQty[b.id] += b.qty; saveKey(LS.bqty(b.id), baitQty[b.id]);
      activeBait = b.id; saveKey(LS.bait, b.id); showToast(`${b.name} 구매·장착!`); updateLabels(); renderShop('bait');
    });
  } else if (tab === 'snack') {
    body.innerHTML = SNACKS.map(s => `<div class="item-card" style="gap:10px;"><div style="flex:0 0 40px;height:40px;display:flex;align-items:center;justify-content:center;background:#071920;border:1px solid var(--line);">${pixelSnackSvg(s.id)}</div><div class="item-info"><div class="item-name">${s.name} <small style="color:var(--chemi);font-size:10px;">${s.buff}</small></div><div class="item-desc">${s.desc}</div></div><button class="buy-btn" data-buy-snack="${s.id}" type="button">${s.price}G</button></div>`).join('');
    body.querySelectorAll('[data-buy-snack]').forEach(btn => btn.onclick = () => {
      const s = SNACKS.find(x => x.id === btn.dataset.buySnack);
      if (gold < s.price) { showToast('골드 부족!'); return; }
      saveGold(gold - s.price);
      activeSnack = s.id; snackTimer = 120; lastSnackSec = -1;
      showToast(`${s.icon} ${s.name}! ${s.buff} (2분)`);
      renderShop('snack');
    });
  } else if (tab === 'rod') {
    const rList = curRods();
    const pSum = `<div style="font-size:11px;color:#7dd3fc;background:rgba(14,165,233,.12);border:1px solid rgba(56,189,248,.35);padding:6px 9px;border-radius:6px;">${curBgMeta().short} 보유효과 누적: 제압 <b>+${rodLv * 4}%</b> · 희귀/전설 입질 <b>+${rodLv * 3}%</b></div>`;
    body.innerHTML = pSum + rList.map(r => {
      const owned = rodLv >= r.lv, eq = rodLv === r.lv, next = r.lv === rodLv + 1;
      const cls = eq ? 'equipped' : (owned ? 'owned' : '');
      const lbl = eq ? '장착중' : (owned ? '보유중' : `${r.price}G`);
      return `<div class="item-card" style="gap:10px;"><div style="flex:0 0 40px;height:40px;display:flex;align-items:center;justify-content:center;background:#071920;border:1px solid var(--line);">${pixelRodSvg(r.lv)}</div><div class="item-info"><div class="item-name">${r.name}</div><div class="item-desc">제압×${r.power} · 허용 ${r.maxKg}kg</div></div><button class="buy-btn ${cls}" data-buy-rod="${r.lv}" ${owned || !next ? 'disabled' : ''} type="button">${lbl}</button></div>`;
    }).join('');
    body.querySelectorAll('[data-buy-rod]').forEach(btn => btn.onclick = () => {
      if (mode !== 'idle') { showToast('채비를 회수한 뒤 장비를 바꿀 수 있어요!'); return; }
      const lv = Number(btn.dataset.buyRod), r = curRods()[lv];
      if (gold < r.price) { showToast('골드 부족!'); return; }
      saveGold(gold - r.price); rodLv = lv; saveKey(rodKeyFor(activeBg), rodLv); showToast(`${r.name} 장착!`); renderShop('rod');
    });
  } else if (tab === 'bg') {
    body.innerHTML = BGS.map(b => {
      const eq = activeBg === b.id;
      const c = FISH.filter(f => f.bg === b.id && dexMap[f.id]).length;
      return `<div class="item-card" style="gap:10px;"><div style="flex:0 0 44px;height:36px;display:flex;align-items:center;justify-content:center;background:#071920;border:1px solid var(--line);overflow:hidden;">${pixelBgSvg(b.id)}</div><div class="item-info"><div class="item-name">${b.name} (${c}/${FISH.filter(f => f.bg === b.id).length})</div><div class="item-desc">${b.desc}</div></div><button class="buy-btn ${eq ? 'equipped' : ''}" data-pick-bg="${b.id}" type="button">${eq ? '출조중' : '이동'}</button></div>`;
    }).join('');
    body.querySelectorAll('[data-pick-bg]').forEach(btn => btn.onclick = () => {
      const nb = btn.dataset.pickBg;
      if (nb === activeBg) return;
      if (mode !== 'idle') {
        showToast('채비를 회수한 뒤 낚시터를 옮길 수 있어요!');
        return;
      }
      activeBg = nb;
      saveKey(LS.bg, activeBg);
      rodLv = getNum(rodKeyFor(activeBg), 0);
      lineLv = getNum(lineKeyFor(activeBg), 0);
      window._resvTipX = undefined;
      window._resvTipY = undefined;
      renderStaticBg();
      updateLabels();
      if (window.ResvAudio) ResvAudio.setAmbient(activeBg);
      showToast(`${curBgMeta().name}로 이동! (전용 장비·수심·어종 ${FISH.filter(f => f.bg === activeBg).length}종)`);
      renderShop('bg');
    });
  } else {
    const lList = curLines();
    const lSum = `<div style="font-size:11px;color:#86efac;background:rgba(34,197,94,.12);border:1px solid rgba(74,222,128,.35);padding:6px 9px;border-radius:6px;">${curBgMeta().short} 보유효과 누적: 강도 <b>+${lineLv * 5}%</b> · 여유시간 <b>+${(lineLv * 0.06).toFixed(2)}s</b></div>`;
    body.innerHTML = lSum + lList.map(l => {
      const owned = lineLv >= l.lv, eq = lineLv === l.lv, next = l.lv === lineLv + 1;
      const cls = eq ? 'equipped' : (owned ? 'owned' : '');
      const lbl = eq ? '장착중' : (owned ? '보유중' : `${l.price}G`);
      return `<div class="item-card" style="gap:10px;"><div style="flex:0 0 40px;height:40px;display:flex;align-items:center;justify-content:center;background:#071920;border:1px solid var(--line);">${pixelLineSvg(l.lv)}</div><div class="item-info"><div class="item-name">${l.name}</div><div class="item-desc">강도×${l.strength} · ${l.desc}</div></div><button class="buy-btn ${cls}" data-buy-line="${l.lv}" ${owned || !next ? 'disabled' : ''} type="button">${lbl}</button></div>`;
    }).join('');
    body.querySelectorAll('[data-buy-line]').forEach(btn => btn.onclick = () => {
      if (mode !== 'idle') { showToast('채비를 회수한 뒤 장비를 바꿀 수 있어요!'); return; }
      const lv = Number(btn.dataset.buyLine), l = curLines()[lv];
      if (gold < l.price) { showToast('골드 부족!'); return; }
      saveGold(gold - l.price); lineLv = lv; saveKey(lineKeyFor(activeBg), lineLv); showToast(`${l.name} 교체!`); renderShop('line');
    });
  }
}
function renderDex() {
  const caughtAll = FISH.filter(f => dexMap[f.id]).length;
  const list = activeDexTab === 'all' ? FISH : FISH.filter(f => f.bg === activeDexTab);
  const caughtTab = list.filter(f => dexMap[f.id]).length;
  document.getElementById('dexCount').textContent = `${caughtTab}/${list.length} (총 ${caughtAll}/${FISH.length})`;
  const dtabs = document.getElementById('dexTabs');
  if (dtabs) {
    dtabs.querySelectorAll('[data-dextab]').forEach(b => {
      const k = b.dataset.dextab;
      b.classList.toggle('active', k === activeDexTab);
      b.onclick = () => { activeDexTab = k; renderDex(); };
    });
  }
  document.getElementById('dexGrid').innerHTML = list.map(f => {
    const rec = dexMap[f.id];
    const hLbl = f.hooks.map(h => `${h}호`).join('·');
    const bgTag = (BGS.find(b => b.id === f.bg) || BGS[0]).short;
    const fd = depthsFor(f.bg);
    if (!rec) return `<div class="dex-card locked"><div class="dex-art">${pixelFishSvg(f)}</div><div class="name">??? (${f.grade})</div><div class="meta">${bgTag} · ${f.depths.map(d => fd[d].label).join('/')}</div><div class="meta">바늘 ${hLbl}</div></div>`;
    return `<div class="dex-card caught"><div class="dex-art">${pixelFishSvg(f)}</div><div class="name">${f.name} · ${f.grade}</div><div class="meta">${rec.bestCm}cm · ${rec.count}마리</div><div class="meta">${bgTag} · ${f.style === 'lift' ? '찌올림' : '찌빨림'}</div></div>`;
  }).join('');
}

// High-res 90s PC pixel reservoir drawing (layered dithered bands, pines, jointed rod!)
function drawWorld(t) {
  ctx.drawImage(bgCanvas, 0, 0);

  // Twinkling scattered stars (brighter as moon nears 그믐달!)
  const starBase = 0.26 + SKY_DARK * 0.62;
  for (let i = 0; i < SKY_STARS.length; i++) {
    const st = SKY_STARS[i];
    const tw = 0.6 + Math.sin(t * 0.85 + st.ph) * 0.4;
    ctx.globalAlpha = Math.min(1, starBase * tw);
    ctx.fillStyle = st.big ? '#f0f8ff' : '#c6dfee';
    const sx = Math.floor(st.x * VW);
    const sy = Math.floor(st.y * horizonY);
    const sz = (st.big && SKY_DARK >= 0.75) ? 2 : 1;
    ctx.fillRect(sx, sy, sz, sz);
  }
  ctx.globalAlpha = 1;

  // Occasional shooting star (별똥별)
  if (meteor.on) {
    const mp = meteor.age / meteor.life;
    const ma = mp < 0.2 ? mp / 0.2 : Math.max(0, 1 - (mp - 0.2) / 0.8);
    const mx0 = meteor.x + meteor.vx * meteor.age;
    const my0 = meteor.y + meteor.vy * meteor.age;
    for (let s = 0; s < 6; s++) {
      const f = s / 5;
      ctx.globalAlpha = ma * (1 - f * 0.85);
      ctx.fillStyle = s === 0 ? '#fffbe6' : (s < 3 ? '#cfe8ff' : '#6aa6d8');
      ctx.fillRect(
        Math.floor(mx0 - meteor.vx * 0.022 * s),
        Math.floor(my0 - meteor.vy * 0.022 * s),
        s === 0 ? 2 : 1,
        s === 0 ? 2 : 1
      );
    }
    ctx.globalAlpha = 1;
  }

  // Slowly drifting & tilting moon (12-min arc behind misty mountains)
  const moonElapsed = sessionStartT >= 0 ? Math.max(0, t - sessionStartT) : 0;
  const moonP = Math.min(1, moonElapsed / 720);
  const mx = Math.floor(VW * (MOON_START_X - moonP * 0.13));
  const my = Math.floor(horizonY * (0.28 + moonP * moonP * 0.56));
  // 캐시된 고퀄 도트 달 스프라이트 그리기 (0 연산 부하!)
  ctx.drawImage(moonCanvas, mx - 24, my - 24);

  // Draw misty mountains & village lights OVER the moon so it sets naturally behind the ridge
  ctx.drawImage(ridgeCanvas, 0, 0);

  // Shimmering moon reflection lines (tracks moon X & phase brightness!)
  const reflScale = MOON_PHASE === 0 ? 1.25 : MOON_PHASE === 1 ? 1.1 : MOON_PHASE === 2 ? 0.95 : MOON_PHASE === 3 ? 0.8 : 0.6;
  ctx.fillStyle = MOON_PHASE === 4 ? '#344c47' : '#4c6d63';
  for (let i = 0; i < 14; i++) {
    const rw = Math.max(2, Math.floor((22 - i) * reflScale) + Math.floor(Math.sin(t * 0.95 + i * 0.8) * 3));
    ctx.fillRect(mx - Math.floor(rw / 2), horizonY + 4 + i * 6, rw, 1);
  }
  ctx.fillStyle = MOON_PHASE === 4 ? '#638273' : '#8cb59e';
  for (let i = 0; i < 7; i++) {
    const rw = Math.max(1, Math.floor((10 - i) * reflScale) + Math.floor(Math.cos(t * 1.15 + i) * 2));
    ctx.fillRect(mx - Math.floor(rw / 2), horizonY + 6 + i * 8, rw, 1);
  }

  // Layered shoreline cattails, reeds & grass tufts (organic pixel clusters)
  drawShorePlants(t);

  // Subtle pixel fireflies drifting slowly above reeds
  fireflies.forEach(ff => {
    const fx = Math.floor((ff.x + Math.sin(t * 0.42 + ff.ph) * 0.025) * VW);
    const fy = Math.floor((ff.y + Math.cos(t * 0.34 + ff.ph) * 0.018) * VH);
    const glow = Math.sin(t * 1.4 + ff.ph);
    ctx.fillStyle = glow > 0.3 ? '#d9ff8f' : (glow > -0.3 ? '#5f9e54' : '#24452b');
    ctx.fillRect(fx, fy, glow > 0.6 ? 2 : 1, glow > 0.6 ? 2 : 1);
  });

  // Pixel ripples around float
  ripples.forEach(rp => {
    const rx = Math.floor(rp.x * VW), ry = Math.floor(rp.y * VH);
    const rr = Math.floor(rp.r * 2);
    ctx.fillStyle = rp.a > 0.4 ? rp.col : '#1f544e';
    for (let a = 0; a < 16; a++) {
      const ang = (a / 16) * Math.PI * 2;
      ctx.fillRect(Math.floor(rx + Math.cos(ang) * rr), Math.floor(ry + Math.sin(ang) * rr * 0.35), 2, 1);
    }
  });

  // Pixel splash droplets on water entry
  splashes.forEach(sp => {
    ctx.fillStyle = sp.life > 0.22 ? '#e6f7f0' : '#7fd6b8';
    ctx.fillRect(Math.floor(sp.x), Math.floor(sp.y), 2, 2);
  });

  // Crisp pixel "촥!" landing pop (left side so rod/PiP never covers it!)
  if (plopTextTimer > 0) {
    const pxT = Math.max(6, Math.floor(floatX * VW) - 20);
    const pyT = Math.floor(floatY * VH - 10 - (0.55 - plopTextTimer) * 14);
    ctx.font = 'bold 8px monospace';
    ctx.fillStyle = '#071419';
    ctx.fillText('촥!', pxT + 1, pyT + 1);
    ctx.fillStyle = '#e6f7f0';
    ctx.fillText('촥!', pxT, pyT);
  }
  // Crisp pixel "지금이니!!" hookset pop (left side!)
  if (biteTextTimer > 0) {
    const btX = Math.max(6, Math.floor(floatX * VW) - 46);
    const btY = Math.floor(floatY * VH - 11 - (0.95 - biteTextTimer) * 14);
    ctx.globalAlpha = Math.min(1, biteTextTimer / 0.35);
    ctx.font = 'bold 10px monospace';
    ctx.fillStyle = '#071419';
    ctx.fillText('지금이니!!', btX + 1, btY + 1);
    ctx.fillStyle = '#ffd166';
    ctx.fillText('지금이니!!', btX, btY);
    ctx.globalAlpha = 1;
  }

  // Multi-joint detailed 1st-person fishing rod (animated cast whip & retrieve lift!)
  const fx = Math.floor(floatX * VW), fy = Math.floor(floatY * VH);
  let rodWhipX = 0, rodWhipY = 0;
  if (mode === 'charging') {
    // 민장대 앞치기 준비: 손으로 채비를 잡아 초릿대가 살짝 안으로 당겨지며 휨
    rodWhipX = Math.floor(-castPower * 8);
    rodWhipY = Math.floor(castPower * 16);
  } else if (mode === 'casting') {
    // 민장대 앞치기: 낮게 밀어 보내며 탄성으로 쭉 펴짐 (0..0.28 릴리스 -> 0.28..1.0 전진 안착)
    if (castProg < 0.28) {
      const w = castProg / 0.28;
      rodWhipX = Math.floor(-8 * (1 - w) - w * 14);
      rodWhipY = Math.floor(16 * (1 - w) - w * 4);
    } else {
      const f = (castProg - 0.28) / 0.72;
      const settle = Math.pow(f, 0.7);
      rodWhipX = Math.floor(-14 * (1 - settle));
      rodWhipY = Math.floor(-4 * (1 - settle) + settle * 8);
    }
  } else if (mode === 'retrieving') {
    rodWhipX = Math.floor(Math.sin(retProg * Math.PI) * 12);
    rodWhipY = Math.floor(-Math.sin(retProg * Math.PI) * 18);
  }
  const isFighting = mode === 'fighting';
  const hookPop = hooksetTimer > 0 ? Math.sin((hooksetTimer / 0.42) * Math.PI) : 0;
  const strainJitter = isFighting && tension > 0.72 ? Math.round(Math.sin(t * 28) * 1.6) : 0;
  const fishYank = isFighting && !holding ? (surgeState === 1 ? 18 : 9) + Math.round(Math.sin(t * 14) * 3) : 0;
  const liftUp = isFighting ? Math.round(rodLiftSmooth) + fishYank + strainJitter - Math.round(hookPop * 34) : (mode === 'landing' ? -30 : (mode === 'strike' ? -22 : (mode === 'prebite' ? -6 : 0)));
  const pullBack = isFighting ? Math.round(rodPullSmooth) - (holding ? 0 : (surgeState === 1 ? 8 : 4)) + Math.round(hookPop * 18) : (mode === 'landing' ? 14 : (mode === 'strike' ? 12 : 0));
  const archBoost = isFighting ? (holding ? 18 + Math.floor(tension * 20) : (surgeState === 1 ? 14 : 9)) + Math.round(hookPop * 12) : (mode === 'charging' ? 14 + Math.round(castPower * 16) : (mode === 'casting' ? Math.round(28 * Math.max(0, 1 - castProg * 1.6)) + 12 : (mode === 'landing' ? 18 : (mode === 'strike' ? 16 : 14))));
  const bx = Math.floor(VW * 0.78), by = Math.floor(VH * 0.92);
  const idleTipX = Math.floor(VW * 0.55), idleTipY = Math.floor(VH * 0.31);
  const rodMaxLen = Math.hypot(idleTipX - bx, idleTipY - by);
  let aimTipX = (mode === 'idle' || mode === 'charging' ? idleTipX : (mode === 'casting' ? Math.floor(VW * 0.57) : fx + 2)) + rodWhipX + pullBack;
  const isWaitLow = (mode === 'waiting' || mode === 'tease' || mode === 'prebite');
  let aimTipY = (mode === 'idle' || mode === 'charging' ? idleTipY : (mode === 'casting' ? Math.floor(VH * 0.29) : (isWaitLow ? Math.min(Math.floor(VH * 0.49), fy - 38) : Math.min(Math.floor(VH * 0.27), fy - 86)) + liftUp)) + rodWhipY;
  // 챔질/힘싸움 시 낚싯대가 고무줄처럼 늘어나지 않도록 실제 길이(곡률 반영)로 고정
  const curDist = Math.hypot(aimTipX - bx, aimTipY - by);
  const allowedLen = Math.max(40, rodMaxLen - Math.max(0, archBoost - 14) * 0.9);
  if (curDist > allowedLen && curDist > 0.001) {
    const k = allowedLen / curDist;
    aimTipX = bx + (aimTipX - bx) * k;
    aimTipY = by + (aimTipY - by) * k;
  }
  const tipLerp = (mode === 'charging' || mode === 'casting') ? 0.38 : (isWaitLow ? 0.10 : (hooksetTimer > 0 ? 0.32 : 0.22));
  if (!Number.isFinite(window._resvTipX)) window._resvTipX = aimTipX;
  if (!Number.isFinite(window._resvTipY)) window._resvTipY = aimTipY;
  window._resvTipX += (aimTipX - window._resvTipX) * tipLerp;
  window._resvTipY += (aimTipY - window._resvTipY) * (isWaitLow ? 0.08 : tipLerp);
  const tipX = Number.isFinite(window._resvTipX) ? Math.round(window._resvTipX) : idleTipX;
  const tipY = Number.isFinite(window._resvTipY) ? Math.round(window._resvTipY) : idleTipY;
  // 민장대 앞치기: 차징·놓기 전엔 채비를 손으로 잡아 초릿대 아래쪽에 살짝 팽팽히 매달림
  let curFx = fx, curFy = fy;
  if (mode === 'charging' || (mode === 'casting' && castProg < 0.24)) {
    castLaunchX = Math.max(0.2, (tipX + 6) / VW);
    castLaunchY = Math.min(0.84, (tipY + (mode === 'charging' ? 28 + castPower * 14 : 18)) / VH);
    floatX = castLaunchX;
    floatY = castLaunchY;
    curFx = Math.floor(floatX * VW);
    curFy = Math.floor(floatY * VH);
  }
  const rodBase = rodLv === 4 ? '#38bdf8' : (rodLv === 3 ? '#e2bd58' : (rodLv === 2 ? '#c4a875' : (rodLv === 1 ? '#64748b' : '#8f7248')));
  const rodDark = rodLv === 4 ? '#0369a1' : (rodLv === 3 ? '#8a6518' : (rodLv === 2 ? '#614a28' : (rodLv === 1 ? '#293548' : '#4a361d')));
  const rodHi   = rodLv === 4 ? '#bae6fd' : (rodLv === 3 ? '#fef08a' : (rodLv === 2 ? '#ead9b3' : (rodLv === 1 ? '#cbd5e1' : '#d6bb8c')));
  const rodLenPx = Math.hypot(tipX - bx, tipY - by) + archBoost;
  const segs = Math.max(96, Math.ceil(rodLenPx * 1.4));
  const ferrules = [0.18, 0.38, 0.58, 0.78];
  for (let s = 0; s <= segs; s++) {
    const u = s / segs;
    const px = bx + (tipX - bx) * u;
    const py = by + (tipY - by) * u - Math.sin(u * Math.PI) * archBoost;
    const ix = Math.round(px), iy = Math.round(py);
    // Smooth high-density continuous taper (butt 3px -> tip 1px, zero stretched blocks!)
    const th = u < 0.22 ? 3 : (u < 0.58 ? 2 : 1);
    const isGrip = u < 0.16;
    const isEndCap = u <= 0.025;
    const isFerrule = !isGrip && ferrules.some(fu => Math.abs(u - fu) < 0.009);
    if (isEndCap) {
      ctx.fillStyle = '#9a7220';
      ctx.fillRect(ix, iy + 1, th + 1, th);
      ctx.fillStyle = '#f3d06b';
      ctx.fillRect(ix, iy, th + 1, th - 1);
      ctx.fillStyle = '#fffbeb';
      ctx.fillRect(ix, iy, 1, 1);
    } else if (isGrip) {
      // Fine tight diagonal grip texture (1px step, never stretches!)
      const diag = ((ix + iy) & 1) === 0;
      ctx.fillStyle = Math.abs(u - 0.155) < 0.009 ? '#e5b94c' : (diag ? '#17120e' : '#3a2b1e');
      ctx.fillRect(ix, iy, th, th);
      if (!diag) { ctx.fillStyle = '#5c4632'; ctx.fillRect(ix, iy, 1, 1); }
    } else if (isFerrule) {
      // Razor-thin metallic gold joint ring
      ctx.fillStyle = '#a37b24';
      ctx.fillRect(ix, iy + (th > 1 ? 1 : 0), th, 1);
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(ix, iy, th, 1);
    } else {
      // Sleek 3-tone high-density cylindrical blank
      ctx.fillStyle = rodDark;
      ctx.fillRect(ix, iy + (th > 1 ? 1 : 0), th, 1);
      ctx.fillStyle = rodBase;
      ctx.fillRect(ix, iy, th, Math.max(1, th - 1));
      if (th >= 2) {
        ctx.fillStyle = rodHi;
        ctx.fillRect(ix, iy, 1, 1);
      }
    }
  }
  // Tiny crisp red braided lillian (릴리안) knot matched to 1px rod tip
  ctx.fillStyle = '#e63946';
  ctx.fillRect(Math.floor(tipX), Math.floor(tipY), 1, 2);

  // Fine continuous pixel fishing line + drifting submerged slender 막대찌 float
  if (mode === 'landing') {
    const lineColor = lineLv === 3 ? '#3eff9e' : (lineLv === 2 ? '#ffd166' : (lineLv === 1 ? '#67e8f9' : '#cbd5e1'));
    const hangLen = 34;
    const isFish = !activeTrash && activeFish;
    const swing = isFish
      ? Math.round(Math.sin(t * 20) * 4 + Math.sin(t * 9.5) * 3)
      : Math.round(Math.sin(t * 5.2) * 3);
    const hx = Math.floor(tipX) + swing;
    const hy = Math.floor(tipY) + hangLen;
    const steps = 22;
    ctx.fillStyle = lineColor;
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      ctx.fillRect(Math.floor(tipX + (hx - tipX) * u), Math.floor(tipY + (hy - tipY) * u), 1, 1);
    }
    if (isFish) {
      const f = activeFish;
      const sc = Math.max(0.85, Math.min(1.85, 0.85 + ((f.cm - f.min) / Math.max(1, f.max - f.min)) * 0.85));
      const bw = Math.round(7 * sc);
      const bh = Math.round(13 * sc);
      const flop = Math.round(Math.sin(t * 32) * (2.5 * sc)); // 파닥파닥!
      const flopFin = flop > 0 ? 1 : -1;
      ctx.fillStyle = f.col;
      ctx.fillRect(hx - Math.floor(bw / 2), hy, bw, bh);
      ctx.fillRect(hx - Math.floor(bw / 2) - 1, hy + 2, bw + 2, Math.max(4, bh - 5));
      ctx.fillStyle = 'rgba(255,255,255,0.32)';
      ctx.fillRect(hx + Math.floor(bw / 2) - 2, hy + 2, 1, Math.max(3, bh - 6));
      ctx.fillStyle = '#061317';
      ctx.fillRect(hx - 2, hy + 2, 2, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(hx - 2, hy + 2, 1, 1);
      ctx.fillStyle = f.fin;
      ctx.fillRect(hx - Math.floor(bw / 2) - 2 - Math.abs(flopFin), hy + 4, 2, 3);
      ctx.fillRect(hx + Math.floor(bw / 2) + 1 + Math.abs(flopFin), hy + 4, 2, 3);
      const ty = hy + bh;
      ctx.fillRect(hx - 2 + flop, ty, 4, 2);
      ctx.fillRect(hx - 4 + Math.round(flop * 1.4), ty + 2, 3, 3);
      ctx.fillRect(hx + 1 + Math.round(flop * 1.4), ty + 2, 3, 3);
      ctx.font = 'bold 8px Galmuri11, monospace';
      ctx.fillStyle = '#061317';
      ctx.fillText('파닥!', hx + Math.floor(bw / 2) + 6, hy + 6);
      ctx.fillStyle = '#ffd166';
      ctx.fillText('파닥!', hx + Math.floor(bw / 2) + 5, hy + 5);
    } else if (activeTrash) {
      const tr = activeTrash;
      const tc = tr.id === 'boot' ? '#3f524c' : (tr.id === 'can' ? '#a44a3f' : (tr.id === 'tangle' ? '#7fd6b8' : '#8da8a5'));
      ctx.fillStyle = tc;
      ctx.fillRect(hx - 5, hy, 10, 12);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(hx - 3, hy + 2, 2, 6);
    }
  } else if (mode !== 'idle') {
    const isInWater = mode === 'waiting' || mode === 'tease' || mode === 'prebite' || mode === 'strike' || mode === 'fighting';
    const isLiftStrike = mode === 'strike' && !activeTrash && activeFish && activeFish.style === 'lift';
    const driftX = !isInWater ? 0
      : (mode === 'fighting' ? Math.sin(t * (surgeState === 1 ? 5.8 : 3.2)) * (surgeState === 1 ? 12.5 : 7.5)
      : (mode === 'strike' ? (isLiftStrike ? Math.sin(t * 2.8) * 2.6 : Math.sin(t * 6.2) * 8.5 + 3)
      : (mode === 'tease' || mode === 'prebite' ? Math.sin(t * 2.1) * 4.2
      : Math.sin(t * 0.72) * 3.0 + Math.cos(t * 1.18) * 1.1)));
    const fxNow = Math.round(curFx + driftX);
    const bobAmp = mode === 'fighting' ? (surgeState === 1 ? 2.4 : 1.5) : (mode === 'strike' ? (isLiftStrike ? 0.6 : 1.8) : 0.9);
    const fyNow = Math.floor(curFy - floatDisp * 0.35 + (isInWater ? Math.sin(t * (mode === 'strike' || mode === 'fighting' ? 4.8 : 1.65)) * bobAmp : 0));
    const waterLineY = curFy + 1;
    const isSubmerged = isInWater && fyNow > waterLineY + 1;

    // Single-pass continuous pixel fishing line synced 1:1 with lineLv spool color
    const lineColor = lineLv === 3 ? '#3eff9e' : (lineLv === 2 ? '#ffd166' : (lineLv === 1 ? '#67e8f9' : '#cbd5e1'));
    const isSurge = mode === 'fighting' && surgeState === 1;
    const lineActive = isSurge ? '#ffae3d' : lineColor;
    const lineGlow = isSurge ? 'rgba(255,174,61,0.26)' : 'rgba(220,248,240,0.14)';
    const slackSag = mode === 'charging' ? 0.8 : (mode === 'casting' ? 2.0 : (mode === 'fighting' && holding ? (isSurge ? 0.2 : 1.4) : 5.5));
    const lineEndY = isInWater ? (fyNow - 6) : (fyNow - 3);
    const lineSteps = Math.max(42, Math.ceil(Math.hypot(fxNow - tipX, lineEndY - tipY) * 1.15));
    for (let s = 0; s <= lineSteps; s++) {
      const u = s / lineSteps;
      const lx = Math.floor(tipX + (fxNow - tipX) * u);
      const ly = Math.floor(tipY + (lineEndY - tipY) * u + Math.sin(u * Math.PI) * slackSag);
      if ((s & 1) === 0) {
        ctx.fillStyle = lineGlow;
        ctx.fillRect(lx, ly - 1, 1, 3);
      }
      ctx.fillStyle = lineActive;
      ctx.fillRect(lx, ly, 1, 1);
      if (s % 9 === 3) {
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(lx, ly, 1, 1);
      }
    }

    // Crisp V-wake trail behind float when sliced sideways during bite or fight!
    if ((mode === 'strike' && !isLiftStrike) || mode === 'fighting') {
      const wakeDir = Math.cos(t * (mode === 'fighting' ? 3.2 : 6.2)) >= 0 ? -1 : 1;
      ctx.fillStyle = 'rgba(212,240,232,0.55)';
      ctx.fillRect(fxNow + wakeDir * 4, waterLineY - 1, 3, 1);
      ctx.fillRect(fxNow + wakeDir * 7, waterLineY + 1, 4, 1);
      ctx.fillRect(fxNow + wakeDir * 6, waterLineY - 2, 2, 1);
    }

    const ch = curChemis()[chemiIdx];
    const haloOuter = ch.color + '33';
    const haloInner = ch.color + '6b';

    // Underwater diffused halo + submerged reflection stem below waterLineY
    if (isInWater) {
      ctx.fillStyle = haloOuter;
      ctx.fillRect(fxNow - 9, waterLineY, 18, 16);
      ctx.fillStyle = haloInner;
      ctx.fillRect(fxNow - 4, waterLineY, 8, 8);
      ctx.globalAlpha = isSubmerged ? 0.72 : 0.55;
      ctx.fillStyle = ch.dim;
      ctx.fillRect(fxNow - 1, waterLineY, 3, 14);
      ctx.fillStyle = ch.color;
      ctx.fillRect(fxNow, waterLineY + 1, 2, isSubmerged ? 8 : 6);
      ctx.globalAlpha = 1;
    }

    // Crisp dark-teal surface meniscus cutting across the float
    if (isInWater) {
      ctx.fillStyle = '#8ad4c4';
      ctx.fillRect(fxNow - 6, waterLineY, 13, 1);
    }

    // Slender 막대찌 shaft + delicate perspective-matched chem-light (PiP handles close-up!)
    const chemiScale = 0.9;
    ctx.globalAlpha = isSubmerged ? 0.62 : 1;
    if (isInWater) {
      ctx.fillStyle = haloOuter;
      ctx.fillRect(fxNow - 5, fyNow - 8, 11, 10);
      ctx.fillStyle = haloInner;
      ctx.fillRect(fxNow - 3, fyNow - 6, 7, 7);
      const stemTop = fyNow - 3;
      const stemLen = Math.max(0, waterLineY - stemTop);
      if (stemLen > 0) {
        // 3-band Korean stick float stem (red / pearl white / red) + shaded body ring
        for (let k = 0; k < stemLen; k++) {
          ctx.fillStyle = k % 3 === 0 ? '#ef4444' : (k % 3 === 1 ? '#f8fafc' : '#f97316');
          ctx.fillRect(fxNow, stemTop + k, 1, 1);
        }
        // Subtle pearled float shoulder at waterline
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(fxNow - 2, waterLineY - 2, 5, 2);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(fxNow - 1, waterLineY - 2, 3, 2);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(fxNow - 1, waterLineY - 2, 1, 1);
      }
    } else {
      // Tiny crisp glowing bead while casting/charging/retrieving (never bulky!)
      ctx.fillStyle = haloOuter;
      ctx.fillRect(fxNow - 2, fyNow - 4, 5, 5);
      ctx.fillStyle = ch.color;
      ctx.fillRect(fxNow, fyNow - 3, 2, 3);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(fxNow, fyNow - 3, 1, 1);
    }
    if (isInWater) drawChemiShape(ctx, fxNow, fyNow, ch, chemiScale, activeBg, !isSubmerged);
    ctx.globalAlpha = 1;
  }
  // Crisp horizontal cast-power gauge drawn on top of water while charging
  if (mode === 'charging') {
    const bw = 112, bh = 8;
    const bx0 = Math.floor((VW - bw) / 2);
    const by0 = Math.floor(VH * 0.72);
    ctx.fillStyle = 'rgba(6, 20, 25, 0.88)';
    ctx.fillRect(bx0 - 2, by0 - 2, bw + 4, bh + 4);
    ctx.fillStyle = '#316a73';
    ctx.fillRect(bx0 - 1, by0 - 1, bw + 2, bh + 2);
    ctx.fillStyle = '#0c2228';
    ctx.fillRect(bx0, by0, bw, bh);
    const zw = Math.floor(bw / 3);
    ctx.fillStyle = 'rgba(103, 232, 249, 0.28)'; ctx.fillRect(bx0, by0, zw, bh);
    ctx.fillStyle = 'rgba(62, 255, 158, 0.28)'; ctx.fillRect(bx0 + zw, by0, zw, bh);
    ctx.fillStyle = 'rgba(255, 209, 102, 0.30)'; ctx.fillRect(bx0 + zw * 2, by0, bw - zw * 2, bh);
    const fw = Math.max(2, Math.floor(castPower * bw));
    ctx.fillStyle = castPower < 0.34 ? '#67e8f9' : (castPower < 0.68 ? '#3eff9e' : '#ffd166');
    ctx.fillRect(bx0, by0, fw, bh);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx0 + fw - 1, by0 - 1, 2, bh + 2);
    ctx.font = 'bold 7px monospace';
    ctx.fillStyle = '#d4f0e8';
    ctx.fillText('발앞', bx0 + 6, by0 - 4);
    ctx.fillText('중간', bx0 + Math.floor(bw / 2) - 8, by0 - 4);
    ctx.fillText('멀리', bx0 + bw - 22, by0 - 4);
  }
}

// High-res 120x152 Pixel Art Observation Scope (PiP)
function drawPip(t) {
  if (mode !== 'waiting' && mode !== 'tease' && mode !== 'prebite' && mode !== 'strike') return;
  const pw = 120, ph = 152, wy = 82;
  // Layered night sky inside scope
  pctx.fillStyle = '#051017'; pctx.fillRect(0, 0, pw, 36);
  pctx.fillStyle = '#0a2029'; pctx.fillRect(0, 36, pw, 30);
  pctx.fillStyle = '#11323b'; pctx.fillRect(0, 66, pw, wy - 66);
  pctx.fillStyle = '#061920'; pctx.fillRect(0, wy, pw, 32);
  pctx.fillStyle = '#041016'; pctx.fillRect(0, wy + 32, pw, ph - wy - 32);

  // Subtle scope reticle ticks
  pctx.fillStyle = 'rgba(127,214,184,0.22)';
  for (let y = 14; y < ph; y += 12) pctx.fillRect(8, y, 4, 1);
  for (let x = 10; x < pw - 10; x += 10) pctx.fillRect(x, wy, 3, 1);

  const cx = 60 + (mode === 'strike' ? Math.round(Math.sin(t * 5.6) * 5) : (mode === 'fighting' ? Math.round(Math.sin(t * 6.4) * 8) : (mode === 'prebite' || mode === 'tease' ? Math.round(Math.sin(t * 2.4) * 2) : 0)));
  const topY = Math.floor(wy - 22 - floatDisp * 1.1 + Math.round(Math.sin(t * 2.5) * 1.0));
  const ch = curChemis()[chemiIdx];

  // Layered stepped pixel glow behind chem-light
  pctx.fillStyle = ch.dim;
  pctx.globalAlpha = 0.28;
  pctx.fillRect(cx - 18, topY - 12, 36, 36);
  pctx.globalAlpha = 0.55;
  pctx.fillRect(cx - 11, topY - 6, 22, 24);
  pctx.globalAlpha = 1;

  // Slender Korean stick float (막대찌) antenna & slim body
  pctx.fillStyle = '#e6f2ec'; pctx.fillRect(cx - 2, topY + 14, 4, 46);
  const bands = ['#ff5c6c', '#1e293b', '#ffd166', '#1e293b', '#ff5c6c', '#1e293b', '#ffd166'];
  bands.forEach((col, i) => {
    pctx.fillStyle = col;
    pctx.fillRect(cx - 2, topY + 16 + i * 5, 4, col === '#1e293b' ? 2 : 4);
  });

  // Slim tapered stick body (no bulky oval!)
  pctx.fillStyle = '#9f1239'; pctx.fillRect(cx - 3, topY + 52, 6, 26);
  pctx.fillStyle = '#e11d48'; pctx.fillRect(cx - 2, topY + 52, 4, 24);
  pctx.fillStyle = '#ffd166'; pctx.fillRect(cx - 3, topY + 62, 6, 3);
  pctx.fillStyle = '#1e293b'; pctx.fillRect(cx - 3, topY + 70, 6, 2);
  pctx.fillStyle = 'rgba(255,255,255,0.32)'; pctx.fillRect(cx - 2, topY + 53, 1, 20);
  pctx.fillStyle = '#cbd5e1'; pctx.fillRect(cx - 1, topY + 78, 2, 18);

  // Glowing chem-light tip (per-background silhouette)
  drawChemiShape(pctx, cx, topY + 14, ch, 2.5, activeBg, true);

  // Crisp rippled pixel water surface
  pctx.fillStyle = '#7fd6b8';
  for (let x = 0; x < pw; x += 2) {
    const dy = Math.round(Math.sin(t * 3 + x * 0.14) * (mode === 'strike' ? 2.2 : 0.8));
    pctx.fillRect(x, wy + dy, 2, 2);
  }
  pctx.fillStyle = ch.dim;
  pctx.fillRect(cx - 3, wy + 4, 6, 22);
  pctx.fillStyle = ch.color;
  pctx.globalAlpha = 0.45;
  pctx.fillRect(cx - 2, wy + 3, 4, 8);
  pctx.globalAlpha = 1;
}

let lastTs = 0;
let gameT = 0; // 슬로모션·히트스톱 배속이 반영된 게임 시간(초)
document.addEventListener('visibilitychange', () => { if (!document.hidden) lastTs = 0; });
function tick(ts) {
  if (!lastTs) lastTs = ts;
  const realDt = Math.max(0, Math.min(0.05, (ts - lastTs) / 1000));
  lastTs = ts;

  // 대물 슬로모션·마이크로 히트스톱: 실시간 기준으로 감쇠하고 게임 dt에만 배속을 적용
  let timeScale = 1;
  if (hitStop > 0) {
    hitStop = Math.max(0, hitStop - realDt);
    timeScale = 0; // 0.06초 찰나 정지
  } else if (slowMo > 0) {
    slowMo = Math.max(0, slowMo - realDt);
    const sp = slowMoTotal > 0 ? Math.max(0, Math.min(1, slowMo / slowMoTotal)) : 0; // 1 → 0
    const ease = sp * sp * (3 - 2 * sp); // smoothstep: 0.38배속에서 1.0배속으로 스르륵 복귀
    timeScale = slowMo > 0 ? 1 - (1 - BIGCATCH_TIME_SCALE) * ease : 1;
  }
  const dt = realDt * timeScale;
  gameT += dt;
  const t = gameT;
  if (sessionStartT < 0) sessionStartT = t;

  // Shooting star timer (more frequent on dark crescent / 그믐 nights)
  if (meteor.on) {
    meteor.age += dt;
    if (meteor.age >= meteor.life) {
      meteor.on = false;
      nextMeteorTimer = (SKY_DARK >= 0.75 ? 10 : SKY_DARK >= 0.5 ? 20 : 38) + Math.random() * (SKY_DARK >= 0.75 ? 14 : 32);
    }
  } else {
    nextMeteorTimer -= dt;
    if (nextMeteorTimer <= 0) {
      meteor.on = true;
      meteor.age = 0;
      meteor.life = 0.55 + Math.random() * 0.3;
      meteor.x = VW * (0.38 + Math.random() * 0.52);
      meteor.y = horizonY * (0.06 + Math.random() * 0.24);
      meteor.vx = -(65 + Math.random() * 45);
      meteor.vy = 26 + Math.random() * 20;
    }
  }

  if (chumTimer > 0) {
    chumTimer = Math.max(0, chumTimer - dt);
    const cSec = Math.ceil(chumTimer);
    if (!lastChumOn) { lastChumOn = true; chumTag.classList.add('on'); }
    if (cSec !== lastChumSec) { lastChumSec = cSec; chumSecEl.textContent = String(cSec); }
  } else if (lastChumOn) {
    lastChumOn = false; lastChumSec = -1; chumTag.classList.remove('on');
  }
  if (snackTimer > 0) {
    snackTimer = Math.max(0, snackTimer - dt);
    const sec = Math.ceil(snackTimer);
    if (sec !== lastSnackSec && snackTag) {
      lastSnackSec = sec;
      const sn = SNACKS.find(x => x.id === activeSnack);
      snackTag.style.display = 'inline-flex';
      snackTag.textContent = `${sn ? sn.icon : '🍜'} ${sec}s`;
    }
    if (snackTimer <= 0) { activeSnack = null; lastSnackSec = -1; if (snackTag) snackTag.style.display = 'none'; }
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    ripples[i].r += dt * 4.5; ripples[i].a -= dt * 0.32;
    if (ripples[i].a <= 0) ripples.splice(i, 1);
  }
  for (let i = splashes.length - 1; i >= 0; i--) {
    splashes[i].x += splashes[i].vx * dt * 0.82;
    splashes[i].y += splashes[i].vy * dt * 0.82;
    splashes[i].vy += 76 * dt;
    splashes[i].life -= dt * 0.9;
    if (splashes[i].life <= 0) splashes.splice(i, 1);
  }
  if (plopTextTimer > 0) plopTextTimer = Math.max(0, plopTextTimer - dt);
  if (biteTextTimer > 0) biteTextTimer = Math.max(0, biteTextTimer - dt);

  // Mode physics
  if (hooksetTimer > 0) hooksetTimer = Math.max(0, hooksetTimer - dt);
  if (mode === 'charging') {
    castPower += castPowerDir * dt * 0.92;
    if (castPower >= 1) { castPower = 1; castPowerDir = -1; }
    else if (castPower <= 0.05) { castPower = 0.05; castPowerDir = 1; }
  } else if (mode === 'casting') {
    castProg += dt * 1.05;
    if (castProg < 0.24) {
      floatDisp = 0;
    } else {
      // 민장대 앞치기 진자 궤적: 낮고 길게 앞으로 뻗어나가 착수 직전 부드럽게 감속
      const f = Math.min(1, (castProg - 0.24) / 0.76);
      const easeOut = 1 - Math.pow(1 - f, 2.1);
      floatX = castLaunchX + (targetFloatX - castLaunchX) * easeOut;
      floatY = castLaunchY + (targetFloatY - castLaunchY) * easeOut - Math.sin(f * Math.PI) * 0.065;
      floatDisp = 0;
    }
    if (castProg >= 1) {
      floatX = targetFloatX;
      floatY = targetFloatY;
      floatDisp = -16; floatTarget = 0;
      mode = 'waiting';
      // Authentic random wait up to 20s (faster with chum or coffee snack)
      const coffeeMult = (activeSnack === 'coffee' && snackTimer > 0) ? 0.88 : 1.0;
      waitTimer = ((chumTimer > 0 ? 4.0 : 6.0) + Math.random() * (chumTimer > 0 ? 9.0 : 14.0)) * coffeeMult;
      teaseLeft = Math.random() < 0.55 ? (Math.random() < 0.35 ? 2 : 1) : 0;
      pipWrap.classList.remove('hidden');
      pipState.textContent = '안착';
      setCue('촥! 조용히 케미라이트를 지켜보세요...');
      spawnSplash(floatX, floatY);
      updateMainBtn();
    }
  } else if (mode === 'retrieving') {
    retProg += dt * 1.3;
    const f = Math.min(1, retProg);
    floatX = retStartX + (0.74 - retStartX) * f;
    floatY = retStartY + (0.48 - retStartY) * f - Math.sin(f * Math.PI) * 0.08;
    if (retProg >= 1) {
      resetIdle('다시 던질 준비 완료!');
    }
  } else if (mode === 'waiting') {
    waitTimer -= dt;
    floatTarget = Math.sin(t * 0.9) * 0.7;
    if (waitTimer <= 0) {
      if (teaseLeft > 0) {
        // Fake-out tease nibble: twitches briefly then goes quiet again!
        teaseLeft -= 1;
        mode = 'tease';
        if (window.ResvAudio) ResvAudio.play('nibble');
        phaseTimer = 1.6 + Math.random() * 1.4;
        pipState.textContent = '까딱..';
        setCue('어… 찌가 살짝 까딱거려요...', 'prebite');
        addRipple(floatX, floatY, '#67e8f9'); updateMainBtn();
      } else {
        const c = pickCatch();
        activeFish = c.isTrash ? null : c.fish;
        activeTrash = c.isTrash ? c.trash : null;
        mode = 'prebite';
        if (window.ResvAudio) ResvAudio.play('nibble');
        phaseTimer = 2.4 + Math.random() * 2.1;
        pipState.textContent = '예신';
        setCue('찌가 까딱거립니다! (예신)', 'prebite');
        addRipple(floatX, floatY, '#67e8f9'); updateMainBtn();
      }
    }
  } else if (mode === 'tease') {
    phaseTimer -= dt;
    floatTarget = Math.sin(t * 5.2) > 0.7 ? -3.0 : 0.8;
    if (phaseTimer <= 0) {
      mode = 'waiting';
      waitTimer = (chumTimer > 0 ? 2.8 : 4.2) + Math.random() * (chumTimer > 0 ? 4.5 : 7.5);
      pipState.textContent = '고요';
      setCue('건드리기만 하고 다시 조용해졌어요...');
      updateMainBtn();
    }
  } else if (mode === 'prebite') {
    phaseTimer -= dt;
    floatTarget = Math.sin(t * 4.5) > 0.65 ? -3.5 : 1.2;
    if (phaseTimer <= 0) {
      mode = 'strike';
      const isLift = activeTrash ? (Math.random() < 0.45) : (activeFish.style === 'lift');
      phaseTimer = isLift ? 4.8 : 3.8;
      pipState.textContent = isLift ? '찌올림' : '찌빨림';
      setCue(isLift ? '찌가 스르륵 올라옵니다! 여유 있게 챔질!' : '찌가 묵직하게 빨립니다! 챔질!', 'strike');
      addRipple(floatX, floatY, '#ffd166'); updateMainBtn();
    }
  } else if (mode === 'strike') {
    phaseTimer -= dt;
    const isLift = !activeTrash && activeFish.style === 'lift';
    floatTarget = isLift ? 22 : -24;
    if (Math.random() < dt * (isLift ? 1.8 : 4.2)) {
      addRipple(floatX, floatY, isLift ? '#ffd166' : '#e6f2ec');
    }
    if (phaseTimer <= 0) {
      consumeBait(); resetIdle('타이밍을 놓쳤습니다!', 'warn');
    }
  } else if (mode === 'landing') {
    landTimer -= dt;
    if (landTimer <= 0) {
      if (activeTrash) landTrash();
      else landFish();
    }
  } else if (mode === 'fighting') {
    const rod = curRods()[rodLv] || RODS[0], line = curLines()[lineLv] || LINES[0];
    const target = fightTargetMeta || activeFish;
    const pf = getFishPersonality(target);
    if (target.traitOverride) pf.trait = target.traitOverride;
    const rodRatio = target.kg / Math.max(0.5, rod.maxKg);
    const overgear = rodRatio > 1.05;
    // Smooth size-to-difficulty curve: tiny fish reel in easily, giant fish keep scaling up without early flat cap!
    const fp = Math.min(3.8, Math.max(0.24, Math.pow(target.kg / 1.35, 0.72) * pf.resistMult));
    const displayLabel = activeTrash ? '묵직한 녀석' : target.name;

    // Balanced, breathable surges (돌진형 / 뻐김형 / 밀당형)
    surgeTimer -= dt;
    if (surgeTimer <= 0) {
      if (surgeState === 0 && Math.random() < (pf.trait === 'dash' ? 0.38 : 0.28)) {
        surgeState = 1;
        surgeTimer = (pf.trait === 'heavy' ? 1.3 : 1.0) + Math.random() * 0.6;
        setCue(overgear ? '버거운 대물! 텐션 85% 밑으로 유지!' : `${displayLabel} 깊게 차고 나갑니다!`, 'warn');
        addRipple(floatX, floatY, '#ff6b6b');
      } else {
        surgeState = 0;
        surgeTimer = (pf.trait === 'tricky' ? 3.2 : 4.0) + Math.random() * 2.2;
        setCue(holding ? '지금! 지그시 들어 올려 제압하세요!' : '대를 세워 텐션을 유지하세요!', 'good');
      }
    }

    const gearGap = overgear ? Math.min(1.85, 1.0 + (rodRatio - 1.0) * 0.55) : 1.0;
    const surgeBoost = surgeState === 1 ? (overgear ? Math.min(0.28, 0.16 + (rodRatio - 1.0) * 0.08) : (pf.trait === 'dash' ? 0.18 : 0.12)) : 0;

    // Leisurely fight pace: rod tier controls tension climb & fighting leverage
    const ramenPow = ((activeSnack === 'ramen' && snackTimer > 0) ? 1.08 : 1.0) * (1 + rodLv * 0.04);
    const drinkStr = ((activeSnack === 'drink' && snackTimer > 0) ? 1.08 : 1.0) * (1 + lineLv * 0.05);
    if (holding) {
      tension += dt * ((0.115 * fp * gearGap / (line.strength * drinkStr)) + surgeBoost);
      fightProg += dt * (0.105 * (rod.power * ramenPow) / Math.max(0.32, fp * (surgeState === 1 ? 1.25 : 0.84)));
    } else {
      tension -= dt * (surgeState === 1 ? 0.14 : 0.25);
      fightProg -= dt * (0.022 * pf.runSpeed * (surgeState === 1 ? 1.35 : 0.82));
    }

    tension = Math.max(0.0, Math.min(1.0, tension));
    fightProg = Math.max(0, Math.min(1, fightProg));

    let ended = false;
    // Rod-tier sturdiness grace time + line passive grace (+0.06s per tier)
    const snapGrace = 0.95 + rodLv * 0.15 + lineLv * 0.06;
    // Over-geared monster random snap chance if recklessly pushed above 89% tension (still fully catchable if feathered carefully!)
    if (overgear && tension >= 0.89 && tension < 0.96) {
      const riskPerSec = Math.min(0.32, (rodRatio - 1.0) * 0.14) / Math.max(1.0, line.strength * 0.85);
      if (Math.random() < riskPerSec * dt) {
        if (window.ResvAudio) ResvAudio.play('snap');
        consumeBait();
        resetIdle(activeTrash ? `뚝! 초보 장비 한계 초과로 원줄 절단!` : `뚝! ${rod.name} 한계! ${target.name} (${target.cm}cm)에 터졌어요!`, 'warn');
        ended = true;
      }
    }

    if (!ended && tension >= 0.96) {
      overTimer += dt;
      setCue(`위험! 줄 터지기 직전! (${Math.max(0, snapGrace - overTimer).toFixed(1)}초)`, 'warn');
      if (overTimer >= snapGrace) {
        if (window.ResvAudio) ResvAudio.play('snap');
        consumeBait();
        resetIdle(activeTrash ? `뚝! 정체 모를 무게에 원줄 절단!` : `뚝! ${target.name} (${target.cm}cm)에 원줄 절단!`, 'warn');
        ended = true;
      }
    } else if (!ended) {
      overTimer = Math.max(0, overTimer - dt * 1.4);
    }

    // Slack line generous 1.8s escape
    if (!ended && tension <= 0.05) {
      slackTimer += dt;
      if (slackTimer >= 0.35) setCue('줄이 너무 느슨해요! 대를 세우세요!', 'prebite');
      if (slackTimer >= 1.8) {
        if (window.ResvAudio) ResvAudio.play('snap');
        consumeBait();
        resetIdle(activeTrash ? `털썩! 줄이 느슨해 빠져 버렸습니다!` : `털썩! 줄이 느슨해 ${target.name} 바늘털이!`, 'warn');
        ended = true;
      }
    } else if (!ended) {
      slackTimer = Math.max(0, slackTimer - dt * 1.6);
    }

    if (!ended) {
      // Smooth dynamic rod lift (higher as tension rises) vs fish yank down when released!
      const targetLift = holding ? -(18 + tension * 46) : (surgeState === 1 ? 18 : 8);
      const targetPull = holding ? (6 + tension * 18) : (surgeState === 1 ? -10 : -4);
      rodLiftSmooth += (targetLift - rodLiftSmooth) * Math.min(1, dt * 8.5);
      rodPullSmooth += (targetPull - rodPullSmooth) * Math.min(1, dt * 8.5);
      fightFill.style.transform = `scaleX(${tension.toFixed(3)})`;
      const fBg = tension >= 0.85 ? '#ff5c5c' : (tension <= 0.14 ? '#ffe066' : (tension > 0.58 ? '#ffae3d' : '#3eff9e'));
      if (fBg !== lastFightBg) { lastFightBg = fBg; fightFill.style.background = fBg; }
      fightProgFill.style.transform = `scaleX(${fightProg.toFixed(3)})`;
      const tTxt = tension >= 0.95 ? '텐션 위험!' : (tension <= 0.12 ? '텐션 느슨!' : `텐션 ${Math.round(tension * 100)}%`);
      if (tTxt !== lastTenTxt) { lastTenTxt = tTxt; fightTensionText.textContent = tTxt; }
      const pTxt = `제압 ${Math.round(fightProg * 100)}%`;
      if (pTxt !== lastProgTxt) { lastProgTxt = pTxt; fightDistText.textContent = pTxt; }
      floatTarget = -22 - (surgeState === 1 ? 8 : 0) - Math.sin(t * (surgeState === 1 ? 22 : 13)) * 5;
      if (fightProg >= 1) {
        mode = 'landing';
        landTimer = 1.15;
        pipWrap.classList.add('hidden');
        fightBar.classList.remove('on');
        if (window.ResvAudio) ResvAudio.play(activeTrash ? 'plop' : 'catch');
        setCue(activeTrash ? '어라… 묵직한 뭔가가 올라왔다!' : '파닥파닥! 건져 올렸다!', activeTrash ? 'warn' : 'good');
      }
    }
  }

  floatDisp += (floatTarget - floatDisp) * Math.min(1, dt * (mode === 'strike' ? 1.8 : 3.4));
  // 1.04배 줌 펀치: 슬로모션 시작과 함께 찌/물보라 지점으로 톡 당겼다가 끝을 향해 부드럽게 복귀
  let zoomK = 0;
  if (hitStop <= 0 && slowMo > 0 && slowMoTotal > 0) {
    const zp = Math.max(0, Math.min(1, slowMo / slowMoTotal)); // 1 → 0
    zoomK = zp * zp * (3 - 2 * zp);
  }
  if (zoomK > 0.0005) {
    // 초점이 화면 안(0..VW, 0..VH)에 있고 배율이 1 이상이라 빈 테두리(검은 여백)는 생기지 않음
    const z = 1 + BIGCATCH_ZOOM * zoomK;
    const fxp = Math.max(0, Math.min(VW, slowMoFx * VW));
    const fyp = Math.max(0, Math.min(VH, slowMoFy * VH));
    ctx.save();
    ctx.setTransform(z, 0, 0, z, fxp * (1 - z), fyp * (1 - z));
    drawWorld(t);
    ctx.restore();
  } else {
    drawWorld(t);
  }
  drawPip(t);
  requestAnimationFrame(tick);
}

if (window.ResvAudio) ResvAudio.setAmbient(activeBg);
updateLabels();
updateMainBtn();
requestAnimationFrame(tick);
