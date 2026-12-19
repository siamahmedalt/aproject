import { useEffect, useMemo, useRef } from "react";
import { ButterflySvg, PigeonSvg, BUTTERFLY_COLORS, randomPigeonColors } from "./Creatures.jsx";
import { rand, reduceMotion } from "../effects.js";

/**
 * Butterflies and pigeons wandering around the whole screen.
 * Each one drifts with a slowly changing heading and wraps around the edges.
 */
export default function Flyers({ butterflies = 12, pigeons = 12 }) {
  const nb = reduceMotion ? Math.min(3, butterflies) : butterflies;
  const np = reduceMotion ? Math.min(3, pigeons) : pigeons;

  const specs = useMemo(() => {
    const list = [];
    for (let i = 0; i < nb; i++) {
      list.push({ kind: "butterfly", colors: BUTTERFLY_COLORS[i % BUTTERFLY_COLORS.length],
        size: rand(24, 38), speed: rand(0.6, 1.3), flap: rand(0.12, 0.2) });
    }
    for (let i = 0; i < np; i++) {
      list.push({ kind: "pigeon", colors: randomPigeonColors(),
        size: rand(30, 52), speed: rand(1.4, 2.6), flap: rand(0.16, 0.26) });
    }
    return list;
  }, [nb, np]);

  const refs = useRef([]);

  useEffect(() => {
    const w = () => window.innerWidth;
    const h = () => window.innerHeight;
    const state = specs.map(() => ({
      x: rand(0, w()), y: rand(0, h()), angle: rand(0, Math.PI * 2), turn: 0, phase: rand(0, 6),
    }));
    let raf = 0, prev = performance.now();

    const frame = (now) => {
      const dt = Math.min(3, (now - prev) / 16.7);
      prev = now;
      specs.forEach((s, i) => {
        const el = refs.current[i];
        if (!el) return;
        const st = state[i];
        // smooth random steering
        st.turn += rand(-0.02, 0.02) * dt;
        st.turn = Math.max(-0.05, Math.min(0.05, st.turn));
        st.angle += st.turn * dt;
        const vx = Math.cos(st.angle) * s.speed;
        const vy = Math.sin(st.angle) * s.speed;
        st.x += vx * dt;
        st.y += vy * dt;
        const pad = 70;
        if (st.x < -pad) st.x = w() + pad;
        if (st.x > w() + pad) st.x = -pad;
        if (st.y < -pad) st.y = h() + pad;
        if (st.y > h() + pad) st.y = -pad;

        if (s.kind === "butterfly") {
          const bob = Math.sin(now / 180 + st.phase) * 4;
          const deg = (st.angle * 180) / Math.PI + 90;
          el.style.transform = `translate(${st.x}px, ${st.y + bob}px) rotate(${deg}deg)`;
        } else {
          const face = vx > 0 ? -1 : 1; // svg faces left
          const tilt = Math.max(-20, Math.min(20, (Math.atan2(vy, Math.abs(vx)) * 180) / Math.PI)) * -face;
          el.style.transform = `translate(${st.x}px, ${st.y}px) scaleX(${face}) rotate(${tilt}deg)`;
        }
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [specs]);

  return (
    <div className="sky" aria-hidden="true">
      {specs.map((s, i) => (
        <div
          key={i}
          ref={(el) => (refs.current[i] = el)}
          className={`flyer ${s.kind}`}
          style={{ width: s.size, height: s.size * (s.kind === "pigeon" ? 0.74 : 0.86), "--flap": `${s.flap}s` }}
        >
          {s.kind === "butterfly" ? <ButterflySvg {...s.colors} /> : <PigeonSvg {...s.colors} />}
        </div>
      ))}
    </div>
  );
}
