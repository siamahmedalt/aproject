import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Button3D from "./Button3D.jsx";
import { rand } from "../effects.js";

const TEASES = ["Nope!", "Too slow!", "Try again", "Hehe", "Not here!", "Missed!", "Nice try"];

/** A button that jumps somewhere else whenever the cursor or a finger comes near, so it can never be pressed. */
export default function RunawayButton({ label = "No", variant = "soft", testId = "runaway-button" }) {
  const ref = useRef(null);
  const size = useRef({ w: 0, h: 0 });
  const pointer = useRef({ x: -9999, y: -9999 });
  const [pos, setPos] = useState(null);
  const [tease, setTease] = useState(null);
  const [hops, setHops] = useState(0);

  const jump = (px, py) => {
    if (px !== undefined) pointer.current = { x: px, y: py };
    const rect = ref.current?.getBoundingClientRect() ?? { left: 0, top: 0, width: 120, height: 56 };
    if (!pos) size.current = { w: rect.width || 120, h: rect.height || 56 };
    const { w, h } = size.current;
    const m = 16;
    const maxX = Math.max(m, window.innerWidth - w - m);
    const maxY = Math.max(m, window.innerHeight - h - m);
    let x, y, tries = 0;
    do {
      x = rand(m, maxX);
      y = rand(m, maxY);
      tries++;
    } while (
      tries < 40 &&
      (Math.hypot(x + w / 2 - pointer.current.x, y + h / 2 - pointer.current.y) < 220 ||
        Math.hypot(x - rect.left, y - rect.top) < 140)
    );
    setPos({ x, y, from: pos ? null : { x: rect.left, y: rect.top } });
    setHops((n) => n + 1);
    setTease(TEASES[Math.floor(rand(0, TEASES.length))]);
  };

  // First hop: start at the original spot, then glide to the new one
  useEffect(() => {
    if (!pos?.from) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setPos((p) => p && { ...p, from: null })));
    return () => cancelAnimationFrame(id);
  }, [pos]);

  // Touch: jump before the tap lands. Needs a non-passive native listener so
  // preventDefault can stop the tap (React's touch handlers are passive).
  const jumpRef = useRef(jump);
  jumpRef.current = jump;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onTouch = (e) => {
      e.preventDefault();
      const t = e.touches[0];
      jumpRef.current(t?.clientX, t?.clientY);
    };
    el.addEventListener("touchstart", onTouch, { passive: false });
    return () => el.removeEventListener("touchstart", onTouch);
  }, [pos === null]);

  const handlers = {
    onPointerEnter: (e) => jump(e.clientX, e.clientY),
    // A click that still gets through (keyboard, fast tap) is never accepted
    onClick: (e) => {
      e.preventDefault();
      jump();
    },
  };

  const button = (
    <Button3D
      ref={ref}
      variant={variant}
      className={pos ? "runaway" : ""}
      style={pos ? { left: pos.from ? pos.from.x : pos.x, top: pos.from ? pos.from.y : pos.y, "--spin": `${(hops % 2 ? 1 : -1) * rand(6, 14)}deg` } : undefined}
      data-testid={testId}
      {...handlers}
    >
      {label}
      {pos && tease && <span key={hops} className="tease">{tease}</span>}
    </Button3D>
  );

  if (!pos) return button;
  return (
    <>
      <span className="no-holder" style={{ width: size.current.w, height: size.current.h }} />
      {createPortal(button, document.body)}
    </>
  );
}
