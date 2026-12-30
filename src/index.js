/**
 * Emilia theme — host half (v3).
 * Injects the pre-plugin boot screen so the loading moment is already
 * Emilia's: a winter night with winter-cloak Emilia on the left, golden,
 * ice-blue and violet "magic factors" (fireflies) drifting around her, the
 * "爱蜜莉雅 / EMILIA" wordmark and an ice-ring spinner. Everything is plain
 * CSS + one tiny boot-time script, so it works before any client module runs.
 * The browser half then takes over with theme tokens, sidebar avatar,
 * mood-reactive backdrop + Puck, and the clickable dress-up dock.
 */
import { BOOT_ART } from './boot-art.js';

/** Deterministic pseudo-random generator so the splash is stable per build. */
function lcg(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Star field: one zero-length round-capped stroke per star. */
function starDots() {
  const rand = lcg(20240721);
  let dots = '';
  for (let i = 0; i < 72; i++) {
    const x = (rand() * 1600).toFixed(1);
    const y = (rand() * 1000).toFixed(1);
    const r = (0.9 + rand() * 2.2).toFixed(2);
    const o = (0.3 + rand() * 0.6).toFixed(2);
    dots += `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" opacity="${o}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">${dots}</svg>`;
}

/** Six-armed snowflake used around the boot artwork. */
function snowflake(cx, cy, r) {
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    d += `M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}`;
    const bx = cx + r * 0.62 * Math.cos(a);
    const by = cy + r * 0.62 * Math.sin(a);
    for (const side of [-1, 1]) {
      const b = a + side * Math.PI / 3.2;
      d += `M${bx.toFixed(1)} ${by.toFixed(1)}L${(bx + r * 0.3 * Math.cos(b)).toFixed(1)} ${(by + r * 0.3 * Math.sin(b)).toFixed(1)}`;
    }
  }
  return d;
}

/**
 * The "magic factors" (魔法因子): tiny glowing motes of mana in three colours
 * that drift up around Emilia like fireflies. CSS-only; the list is produced
 * here so CSS and the preview share one deterministic set of positions.
 * Each entry: [left%, top%, sizePx, colour index, durationS, delayS, risePx, driftPx].
 */
export const BOOT_MOTES = (() => {
  const rand = lcg(7071979);
  const list = [];
  // A loose cloud around Emilia on the left + a few strays across the night.
  for (let i = 0; i < 34; i++) {
    const cluster = i < 24;
    const left = cluster ? 2 + rand() * 46 : 30 + rand() * 68;
    const top = cluster ? 14 + rand() * 78 : 8 + rand() * 70;
    const size = +(2.4 + rand() * 5.4).toFixed(1);
    const col = i % 7 === 3 ? 1 : (i % 5 === 2 ? 2 : 0); // mostly warm gold, some ice blue / violet
    // G17: no opacity pulsing any more — a calm, slow float (9–18 s), each mote keeps a constant glow.
    const dur = +(9 + rand() * 9).toFixed(1);
    const delay = +(-(rand() * dur)).toFixed(1);
    const rise = Math.round(26 + rand() * 96);
    const drift = Math.round((rand() - 0.5) * 130);
    list.push([left, top, size, col, dur, delay, rise, drift]);
  }
  return list;
})();

export function motesHtml() {
  return BOOT_MOTES.map(([x, y, s, c, t, d, r, dx]) => `<i class="em-mote em-mote-${c}" style="--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%;--s:${s}px;--t:${t}s;--d:${d}s;--r:${r}px;--dx:${dx}px"></i>`).join('');
}

/**
 * G18 — the boot screen's snow: 28 six-armed crystals, spread across the whole width. Each one has its own
 * fall duration (16–40 s), negative delay (golden-ratio phases so the viewport is full on frame one), sideways
 * drift, spin duration (14–36 s, alternating direction) and static top/left (used when motion is reduced).
 * Entry: [x%, y%, sizePx, opacity, fallDurS, fallDelayS, dxPx, spinDurS, spinDelayS, direction(+1|-1)].
 */
export const BOOT_SNOW = (() => {
  const rand = lcg(20181224);
  const list = [];
  const N = 28;
  const used = new Set();
  for (let i = 0; i < N; i++) {
    const r = rand();
    const x = +(2 + r * 96).toFixed(1);
    const y = +(2 + rand() * 94).toFixed(1);
    const big = i % 3 === 0;
    const size = +(big ? (20 + rand() * 10) : (11 + rand() * 7)).toFixed(1);
    const op = +(big ? (0.42 + rand() * 0.18) : (0.34 + rand() * 0.2)).toFixed(2);
    let dur = 0;
    for (let k = 0; k < 12; k++) { dur = Math.round(16 + rand() * 24); if (!used.has(dur)) break; }
    used.add(dur);
    const phase = ((i * 0.6180339887498949 + 0.11) % 1 + 1) % 1;
    const delay = +(-(phase * dur)).toFixed(2);
    const dx = Math.round((rand() - 0.5) * 120);
    const spin = Math.round(14 + rand() * 22);
    const spinDelay = +(-(rand() * spin)).toFixed(2);
    const dir = i % 2 === 0 ? 1 : -1;
    list.push([x, y, size, op, dur, delay, dx, spin, spinDelay, dir]);
  }
  return list;
})();

export function bootSnowHtml() {
  return BOOT_SNOW.map(([x, y, s, o, dur, del, dx, spin, spinDel, dir]) =>
    `<span class="em-boot-snow-item" style="--em-bs-x:${x}%;--em-bs-y:${y}%;--em-bs-s:${s}px;--em-bs-o:${o};--em-bs-dur:${dur}s;--em-bs-del:${del}s;--em-bs-dx:${dx}px;--em-bs-spin:${spin}s;--em-bs-spin-del:${spinDel}s;--em-bs-dir:${dir > 0 ? 'normal' : 'reverse'}"><svg viewBox="-12 -12 24 24" aria-hidden="true" focusable="false"><path d="${snowflake(0, 0, 10)}" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg></span>`).join('');
}

export function buildBootCss(art = BOOT_ART) {
  const stars = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(starDots());
  return `
/* ===== Emilia theme: pre-plugin boot screen (art: official, see NOTICE.md) ===== */
body:has([data-dsh-boot]):not([data-ds-dark-theme]) { background-color: #f6f2ff !important; }
body:has([data-dsh-boot])[data-ds-dark-theme] { background-color: #070a1a !important; }

[data-dsh-boot] {
  position: relative;
  overflow: hidden;
  height: 100%;
  background:
    radial-gradient(76% 62% at 44% -6%, rgba(176,150,255,.62), transparent 70%),
    radial-gradient(52% 54% at 2% 88%, rgba(124,206,255,.5), transparent 72%),
    radial-gradient(48% 46% at 98% 90%, rgba(255,180,228,.4), transparent 72%),
    linear-gradient(158deg, #f8f4ff 0%, #e6defc 44%, #c9d2f8 100%) !important;
}
body[data-ds-dark-theme] [data-dsh-boot] {
  background:
    radial-gradient(76% 62% at 44% -6%, rgba(122,96,246,.42), transparent 72%),
    radial-gradient(52% 54% at 2% 88%, rgba(72,156,236,.3), transparent 72%),
    radial-gradient(48% 46% at 98% 90%, rgba(168,92,222,.3), transparent 72%),
    linear-gradient(158deg, #060918 0%, #0f1434 48%, #1d1848 100%) !important;
}
/* static star dots only (behind everything). G17: no twinkle animation; G18: the snow is now real DOM snowflakes
   (.em-boot-snow) that spin and fall on their own, so no static snow image lives here any more. */
[data-dsh-boot]::before {
  content: "";
  position: absolute; inset: 0; pointer-events: none; z-index: 0;
  background-image: url("${stars}");
  background-size: 100% 100%;
  background-repeat: no-repeat;
  opacity: .5;
}
/* the aurora ribbon glimmering across the top */
[data-dsh-boot]::after {
  content: "";
  position: absolute; left: -10%; right: -10%; top: -12%; height: 62%; pointer-events: none; z-index: 0;
  background:
    radial-gradient(38% 60% at 22% 30%, rgba(150,210,255,.5), transparent 70%),
    radial-gradient(34% 56% at 48% 18%, rgba(190,150,255,.45), transparent 70%),
    radial-gradient(30% 52% at 74% 34%, rgba(255,170,220,.32), transparent 70%);
  filter: blur(28px);
  animation: em-boot-aurora 14s ease-in-out infinite alternate;
}
/* winter-cloak Emilia standing in the snow on the LEFT */
.em-boot-art {
  position: absolute; left: clamp(-24px, 3vw, 90px); bottom: 0; z-index: 1;
  display: block; height: min(92%, 1020px); width: auto; max-width: 46vw;
  object-fit: contain; object-position: center bottom;
  pointer-events: none;
  /* v16: no drop-shadow and no mask on the portrait. drop-shadow blurs the transparent canvas border into a visible
     rectangle behind Emilia (the bright/dark box the user saw on the boot screen); the soft halo is painted by the
     separate .em-boot-glow element instead. */
  filter: none;
  animation: em-boot-float 6.5s ease-in-out infinite alternate;
  user-select: none; -webkit-user-drag: none;
}
/* soft mana halo behind her */
.em-boot-glow {
  position: absolute; left: 0; top: 8%; width: min(56vw, 720px); aspect-ratio: 1; z-index: 0; pointer-events: none;
  background: radial-gradient(closest-side, rgba(160,216,255,.55), rgba(190,160,255,.28) 46%, transparent 72%);
  filter: blur(26px);
  transform: translateX(-22%);
  animation: em-boot-glow 9s ease-in-out infinite alternate;
}
/* G18: boot snow — real DOM snowflakes. The outer item only falls (translate), the inner svg only spins (rotate). */
.em-boot-snow { display: block; position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; user-select: none; color: #ffffff; }
body:not([data-ds-dark-theme]) .em-boot-snow { color: #43378f; }
body:not([data-ds-dark-theme]) .em-boot-snow-item { opacity: calc(var(--em-bs-o, .45) + .18); }
.em-boot-snow-item {
  position: absolute; left: var(--em-bs-x, 50%); top: var(--em-bs-y, 10%); width: var(--em-bs-s, 16px); height: var(--em-bs-s, 16px);
  opacity: var(--em-bs-o, .45); pointer-events: none; will-change: transform;
  animation: em-boot-snow-fall var(--em-bs-dur, 24s) linear var(--em-bs-del, 0s) infinite;
}
.em-boot-snow-item svg { display: block; width: 100%; height: 100%; transform-origin: center; animation: em-boot-snow-spin var(--em-bs-spin, 22s) linear var(--em-bs-spin-del, 0s) infinite; animation-direction: var(--em-bs-dir, normal); }
/* fireflies / magic factors drifting upward around Emilia */
.em-boot-fx { position: absolute; inset: 0; z-index: 1; pointer-events: none; overflow: hidden; }
.em-boot-fx::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 22%;
  background: linear-gradient(180deg, transparent, rgba(255,255,255,.42) 62%, rgba(255,255,255,.72));
}
body[data-ds-dark-theme] .em-boot-fx::after {
  background: linear-gradient(180deg, transparent, rgba(150,175,255,.14) 62%, rgba(190,205,255,.3));
}
.em-mote {
  position: absolute; left: var(--x); top: var(--y); width: var(--s); height: var(--s); border-radius: 50%;
  background: radial-gradient(circle at 40% 40%, #fff 0%, #ffe9a6 34%, rgba(255,196,92,.85) 62%, rgba(255,180,70,0) 100%);
  box-shadow: 0 0 8px 2px rgba(255,214,120,.75), 0 0 22px 6px rgba(255,190,90,.35);
  /* G17: steady glow (no fade in/out); only the position drifts, slowly, back and forth. */
  opacity: .7;
  animation: em-mote-drift var(--t) ease-in-out var(--d) infinite alternate;
  will-change: transform;
}
body:not([data-ds-dark-theme]) [data-dsh-boot] .em-mote { opacity: .66; }
.em-mote-1 {
  background: radial-gradient(circle at 40% 40%, #fff 0%, #d6f4ff 34%, rgba(120,212,255,.85) 62%, rgba(110,200,255,0) 100%);
  box-shadow: 0 0 8px 2px rgba(150,225,255,.8), 0 0 24px 7px rgba(110,200,255,.38);
}
.em-mote-2 {
  background: radial-gradient(circle at 40% 40%, #fff 0%, #f0e2ff 34%, rgba(196,160,255,.85) 62%, rgba(180,140,255,0) 100%);
  box-shadow: 0 0 8px 2px rgba(214,186,255,.78), 0 0 24px 7px rgba(170,130,250,.36);
}
/* a couple of larger, softer bokeh orbs drifting up */
.em-mote:nth-child(4n+1) { filter: blur(1.2px) brightness(1.08); }

/* the loading card sits to the right of Emilia */
[data-dsh-boot] > div:not(.em-boot-fx):not(.em-boot-snow) {
  position: relative; z-index: 3;
  display: flex; flex-direction: column; align-items: center; gap: 14px;
  padding: 0 24px;
  margin-left: min(40vw, 500px);
  animation: em-boot-rise .8s cubic-bezier(.2,.8,.2,1) both;
}
/* mana crest above the wordmark */
[data-dsh-boot] > div:not(.em-boot-fx):not(.em-boot-snow)::before {
  content: "✦"; display: grid; place-items: center;
  width: 46px; height: 46px; margin-bottom: 2px;
  font-size: 18px; line-height: 1; color: #fff6d8;
  border-radius: 50%;
  background: radial-gradient(circle at 36% 32%, #fff8df 0%, #ffd98a 38%, #ffb85c 72%, rgba(255,180,90,.2) 100%);
  box-shadow: 0 0 0 1px rgba(255,255,255,.65), 0 0 22px 4px rgba(255,214,130,.65), 0 0 46px 10px rgba(255,190,110,.32);
  animation: em-boot-bob 3.8s ease-in-out infinite alternate;
}

/* wordmark -> 爱蜜莉雅 EMILIA */
[data-dsh-boot] [class*="_wordmark_"] {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  font-size: 0 !important; line-height: 0 !important; letter-spacing: 0 !important;
  color: transparent !important;
}
[data-dsh-boot] [class*="_wordmark_"]::before {
  content: "爱蜜莉雅";
  font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif;
  font-size: 30px; line-height: 38px; font-weight: 700; letter-spacing: .24em; padding-left: .24em;
  background: linear-gradient(100deg, #3a2a7a 0%, #6a4fd0 45%, #2f8fd8 100%);
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 10px rgba(255,255,255,.6));
}
body[data-ds-dark-theme] [data-dsh-boot] [class*="_wordmark_"]::before {
  background: linear-gradient(100deg, #ffffff 0%, #ffe6b0 38%, #d6c9ff 68%, #9fd6ff 100%);
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 16px rgba(255,214,140,.5)) drop-shadow(0 2px 14px rgba(120,110,255,.55));
}
[data-dsh-boot] [class*="_wordmark_"]::after {
  content: "E M I L I A";
  font-family: "Montserrat", "Segoe UI", system-ui, sans-serif;
  font-size: 10px; line-height: 14px; font-weight: 600; letter-spacing: .5em; padding-left: .5em;
  color: #7a63d6;
}
body[data-ds-dark-theme] [data-dsh-boot] [class*="_wordmark_"]::after { color: #c8b8ff; }

/* hint -> 魔法因子正在汇聚…… */
[data-dsh-boot] [class*="_hint_"] {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 0 !important; line-height: 0 !important;
  color: transparent !important;
  opacity: .92;
}
[data-dsh-boot] [class*="_hint_"]::after {
  content: "魔法因子正在汇聚……";
  font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif;
  font-size: 13px; line-height: 20px; letter-spacing: .26em; padding-left: .26em;
  color: #5f559e;
}
body[data-ds-dark-theme] [data-dsh-boot] [class*="_hint_"]::after { color: #cfc6ff; }

/* spinner -> ice ring with a warm gold spark */
[data-dsh-boot-spinner] {
  width: 26px !important; height: 26px !important;
  border: 2px solid rgba(106, 79, 208, .18) !important;
  box-shadow: 0 0 16px rgba(120, 96, 230, .35), inset 0 0 6px rgba(120, 96, 230, .18);
  animation-duration: 2.1s !important;
}
[data-dsh-boot-spinner]::after {
  background: conic-gradient(#ffd98a 0deg, #8f7bff 90deg, #6fc3ff 180deg, rgba(255,255,255,0) 250deg) !important;
}

/* failure state keeps readable text on Emilia's canvas */
[data-dsh-boot] [class*="_failed_"] {
  margin-top: 4px;
  padding: 14px 18px;
  border-radius: 14px;
  background: rgba(255,255,255,.78);
  border: 1px solid rgba(106, 79, 208, .18);
  backdrop-filter: blur(8px);
}
body[data-ds-dark-theme] [data-dsh-boot] [class*="_failed_"] {
  background: rgba(20, 24, 51, .78);
  border-color: rgba(160, 150, 255, .2);
}

/* narrow windows: let Emilia stay on the left but small, and re-centre the title on the right */
@media (max-width: 900px) {
  .em-boot-art { left: -10vw; height: min(70%, 640px); opacity: .62; }
  .em-boot-glow { opacity: .5; }
  [data-dsh-boot] > div:not(.em-boot-fx):not(.em-boot-snow) { margin-left: 0; transform: translateX(8vw); }
}
@media (max-width: 560px) {
  .em-boot-art { left: -24vw; height: min(54%, 480px); opacity: .45; }
  [data-dsh-boot] > div:not(.em-boot-fx):not(.em-boot-snow) { margin-left: 0; transform: none; }
  [data-dsh-boot] [class*="_wordmark_"]::before { font-size: 24px; }
}

@keyframes em-boot-spin { to { transform: rotate(360deg); } }
@keyframes em-boot-snow-fall { from { transform: translate3d(0, -115vh, 0); } to { transform: translate3d(var(--em-bs-dx, 0px), 15vh, 0); } }
@keyframes em-boot-snow-spin { to { transform: rotate(360deg); } }
@keyframes em-boot-aurora { 0% { transform: translate3d(-3%, 0, 0); } 100% { transform: translate3d(3%, 3%, 0); } }
@keyframes em-boot-float { 0% { transform: translateY(0); } 100% { transform: translateY(-8px); } }
/* G17/G20: the halo drifts gently by transform only — constant opacity, constant scale (no breathing, no pulse). */
@keyframes em-boot-glow { 0% { transform: translateX(-22%); } 100% { transform: translateX(-19%); } }
@keyframes em-boot-bob { 0% { transform: translateY(0); } 100% { transform: translateY(-5px); } }
@keyframes em-boot-rise { 0% { opacity: 0; translate: 0 10px; } 100% { opacity: 1; translate: 0 0; } }
/* G17: position-only drift (no opacity, no scale pulse) — a gentle back-and-forth via "alternate". */
@keyframes em-mote-drift {
  0%   { transform: translate3d(0, 0, 0); }
  50%  { transform: translate3d(calc(var(--dx) * .55), calc(var(--r) * -.55), 0); }
  100% { transform: translate3d(var(--dx), calc(var(--r) * -1), 0); }
}
@media (prefers-reduced-motion: reduce) {
  [data-dsh-boot]::before, [data-dsh-boot]::after,
  .em-boot-art, .em-boot-glow, .em-mote,
  .em-boot-snow-item, .em-boot-snow-item svg,
  [data-dsh-boot] > div:not(.em-boot-fx):not(.em-boot-snow), [data-dsh-boot] > div:not(.em-boot-fx):not(.em-boot-snow)::before,
  [data-dsh-boot] [class*="_hint_"] { animation: none !important; }
  /* G17/G18: motes keep a steady glow; snow crystals stay visible at their static --em-bs-x/--em-bs-y spots. */
  .em-mote { opacity: .72; }
  .em-boot-snow-item { transform: none !important; }
  .em-boot-snow-item svg { transform: none !important; }
}
`;
}

/**
 * Boot-time script: decorates the native boot node with the artwork frame and
 * the firefly layer, then goes quiet. No dependency, no network, no storage.
 */
export function buildBootScript(art = BOOT_ART) {
  const hero = JSON.stringify(art.hero || '');
  return `(function(){
  var KEY = '__dshEmiliaBootFx';
  if (window[KEY]) return;
  var observer = null;
  var stopped = false;
  function decorate() {
    if (stopped) return;
    var boot = document.querySelector('[data-dsh-boot]');
    if (!boot || boot.getAttribute('data-em-fx') === '1') return;
    boot.setAttribute('data-em-fx', '1');
    try {
      var art = document.createElement('img');
      art.className = 'em-boot-art';
      art.alt = ''; art.draggable = false; art.decoding = 'async';
      art.src = ${hero};
      var glow = document.createElement('span'); glow.className = 'em-boot-glow';
      var fx = document.createElement('div'); fx.className = 'em-boot-fx'; fx.setAttribute('aria-hidden', 'true');
      fx.innerHTML = ${JSON.stringify(motesHtml())};
      var snow = document.createElement('span'); snow.className = 'em-boot-snow'; snow.setAttribute('aria-hidden', 'true');
      snow.innerHTML = ${JSON.stringify(bootSnowHtml())};
      boot.insertBefore(snow, boot.firstChild);
      boot.insertBefore(fx, boot.firstChild);
      boot.insertBefore(art, fx);
      boot.insertBefore(glow, art);
    } catch (e) {}
  }
  window[KEY] = { decorate: decorate };
  var start = function() {
    decorate();
    if (typeof MutationObserver === 'function' && !stopped) {
      observer = new MutationObserver(decorate);
      observer.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(function() { if (observer) { observer.disconnect(); observer = null; } stopped = true; }, 24000);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();`;
}

export function apply(ctx) {
  ctx.on('webserver/index-inject', (table) => {
    table.push({ kind: 'style', text: buildBootCss() });
    table.push({ kind: 'script', placement: 'body', text: buildBootScript() });
  });
}
