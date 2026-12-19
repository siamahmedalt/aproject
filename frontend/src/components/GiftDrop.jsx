import { useEffect, useRef, useState } from "react";
import { PigeonSvg } from "./Creatures.jsx";
import { burstConfetti } from "../effects.js";

const FLIGHT_MS = 4200;

function MiniGift() {
  return (
    <svg viewBox="0 0 58 52" aria-hidden="true">
      <line x1="29" y1="0" x2="29" y2="12" stroke="#8d84b8" strokeWidth="2" />
      <rect x="6" y="20" width="46" height="30" rx="5" fill="#e0249b" />
      <rect x="2" y="12" width="54" height="11" rx="4" fill="#ff7cc3" />
      <rect x="25" y="12" width="8" height="38" fill="#fff4fb" />
      <path d="M29 12 Q18 2 14 10 Q18 14 29 12 Q40 2 44 10 Q40 14 29 12" fill="#fff4fb" />
    </svg>
  );
}

/** A big pigeon crosses from right to left and drops the mystery gift in the middle. */
export default function GiftDrop({ onOpened }) {
  const bird = useRef(null);
  const carry = useRef(null);
  const gift = useRef(null);
  const [phase, setPhase] = useState("flying"); // flying → falling → landed → opening

  useEffect(() => {
    const holder = bird.current;
    const w = window.innerWidth;
    const width = holder.offsetWidth || 220;
    const distance = w + width * 2 + 80;
    const carryCenter = (carry.current.offsetLeft || 82) + (carry.current.offsetWidth || 58) / 2;
    const dropFraction = Math.min(0.9, Math.max(0.1, (w + 40 + carryCenter - w / 2) / distance));

    const anim = holder.animate?.(
      [
        { transform: "translate(0, 0)" },
        { transform: `translate(${-distance * 0.5}px, 34px)` },
        { transform: `translate(${-distance}px, -24px)` },
      ],
      { duration: FLIGHT_MS, easing: "linear", fill: "forwards" }
    );

    const drop = setTimeout(() => {
      const cr = carry.current.getBoundingClientRect();
      carry.current.style.visibility = "hidden";
      setPhase("falling");
      requestAnimationFrame(() => fall(cr.top + cr.height / 2));
    }, FLIGHT_MS * dropFraction);

    return () => {
      clearTimeout(drop);
      anim?.cancel();
    };
  }, []);

  function fall(fromY) {
    const el = gift.current;
    if (!el) return;
    const gh = el.offsetHeight || 140;
    const endTop = window.innerHeight / 2 - gh / 2 + Math.min(110, window.innerHeight * 0.1);
    const startTop = fromY - gh / 2;
    const done = () => {
      el.style.top = `${endTop}px`;
      el.style.transform = "";
      setPhase("landed");
      el.focus({ preventScroll: true });
    };
    const a = el.animate?.(
      [
        { transform: `translateY(${startTop}px) scale(.42) rotate(-12deg)` },
        { transform: `translateY(${endTop}px) scale(1) rotate(5deg)`, offset: 0.7, easing: "ease-out" },
        { transform: `translateY(${endTop - 36}px) scale(1) rotate(-3deg)`, offset: 0.85, easing: "ease-in" },
        { transform: `translateY(${endTop}px) scale(1) rotate(0)` },
      ],
      { duration: 1300, easing: "cubic-bezier(.5,0,.9,.6)" }
    );
    if (a) a.onfinish = done;
    else done();
  }

  const open = () => {
    if (phase !== "landed") return;
    setPhase("opening");
    const r = gift.current.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + r.height / 3, 180);
    setTimeout(onOpened, 700);
  };

  return (
    <>
      <div ref={bird} className="big-pigeon" aria-hidden="true">
        <div className="flyer pigeon big">
          <PigeonSvg body="#e5defa" wing="#ffffff" shade="#a99fd6" />
        </div>
        <div ref={carry} className="carry"><MiniGift /></div>
      </div>
      <button
        ref={gift}
        type="button"
        className={`gift ${phase}`}
        style={{ visibility: phase === "flying" ? "hidden" : "visible" }}
        onClick={open}
        aria-label="Open the mystery gift"
      >
        <span className="gift-rays" aria-hidden="true" />
        <span className="gift-lid"><span className="bow" /></span>
        <span className="gift-box" />
        <span className="gift-tag">tap to open</span>
      </button>
    </>
  );
}
