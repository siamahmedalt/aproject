/* Canvas effects: confetti bursts and a sparkle trail behind the cursor. */

export const reduceMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const rand = (min, max) => min + Math.random() * (max - min);

const COLORS = ["#e0249b", "#ff7cc3", "#7c3aed", "#ffd1e6", "#ffffff", "#ffd43b", "#69db7c", "#4dabf7"];

function makeLayer(className) {
  const canvas = document.createElement("canvas");
  canvas.className = className;
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const resize = () => {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  window.addEventListener("resize", resize);
  resize();
  return { canvas, ctx };
}

function heartPath(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.3);
  ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.4, -s, 0, -s * 0.35);
  ctx.bezierCurveTo(s * 0.4, -s, s, -s * 0.4, 0, s * 0.3);
  ctx.fill();
}

function starPath(ctx, s) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? s * 0.35 : s;
    const a = (i * Math.PI) / 4;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
}

/* ---------- confetti ---------- */
let confetti = null;
const parts = [];

function confettiStep() {
  const { ctx } = confetti;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.vy += 0.2; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
    if (p.life <= 0 || p.y > innerHeight + 40) { parts.splice(i, 1); continue; }
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.life / 30);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.shape === 0) heartPath(ctx, p.size);
    else if (p.shape === 1) starPath(ctx, p.size * 0.7);
    else ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  }
  if (parts.length) requestAnimationFrame(confettiStep);
  else { confetti.running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}

export function burstConfetti(x, y, count = 120) {
  if (typeof document === "undefined") return;
  if (!confetti) confetti = makeLayer("fx-confetti");
  if (!confetti.ctx) return;
  if (reduceMotion) count = Math.min(count, 30);
  for (let i = 0; i < count; i++) {
    const a = rand(0, Math.PI * 2), v = rand(3, 12);
    parts.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4,
      size: rand(6, 11), color: COLORS[i % COLORS.length],
      rot: rand(0, 6), vr: rand(-0.3, 0.3), life: rand(70, 140),
      shape: Math.floor(rand(0, 4)),
    });
  }
  if (!confetti.running) { confetti.running = true; requestAnimationFrame(confettiStep); }
}

export function celebrate(x = innerWidth / 2, y = innerHeight / 2) {
  burstConfetti(x, y, 140);
  setTimeout(() => burstConfetti(innerWidth * 0.18, innerHeight * 0.35, 90), 220);
  setTimeout(() => burstConfetti(innerWidth * 0.82, innerHeight * 0.35, 90), 420);
}

/* ---------- sparkle trail ---------- */
export function startSparkleTrail() {
  if (reduceMotion || typeof document === "undefined") return () => {};
  const layer = makeLayer("fx-sparkles");
  const { ctx, canvas } = layer;
  if (!ctx) return () => canvas.remove();
  const dots = [];
  let raf = 0, last = 0;

  const add = (x, y) => {
    const now = performance.now();
    if (now - last < 24) return;
    last = now;
    dots.push({ x, y, vx: rand(-0.6, 0.6), vy: rand(-1.4, -0.3), life: 40, size: rand(3, 7),
      color: COLORS[Math.floor(rand(0, 4))], heart: Math.random() < 0.4 });
    if (!raf) raf = requestAnimationFrame(step);
  };
  const step = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = dots.length - 1; i >= 0; i--) {
      const d = dots[i];
      d.x += d.vx; d.y += d.vy; d.life--;
      if (d.life <= 0) { dots.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = d.life / 40;
      ctx.translate(d.x, d.y);
      ctx.fillStyle = d.color;
      d.heart ? heartPath(ctx, d.size) : starPath(ctx, d.size);
      ctx.restore();
    }
    raf = dots.length ? requestAnimationFrame(step) : 0;
  };
  const onMove = (e) => add(e.clientX, e.clientY);
  const onTouch = (e) => e.touches[0] && add(e.touches[0].clientX, e.touches[0].clientY);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("touchmove", onTouch, { passive: true });
  return () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("touchmove", onTouch);
    cancelAnimationFrame(raf);
    canvas.remove();
  };
}
