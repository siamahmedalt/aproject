import { useRef, useState, useEffect } from "react";
import Ask from "./Ask.jsx";
import GiftDrop from "./GiftDrop.jsx";
import { celebrate } from "../effects.js";

export const PIGEON_DELAY_MS = 2200;

/** "So you love me?" → "I love you 3000/365/24/7" → the white pigeon drops the gift. */
export default function LovePage({ onGiftOpened }) {
  const [said, setSaid] = useState(false);
  const [pigeon, setPigeon] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const yes = (_answer, e) => {
    if (said) return;
    setSaid(true);
    const r = e.currentTarget.getBoundingClientRect();
    celebrate(r.left + r.width / 2, r.top + r.height / 2);
    timer.current = setTimeout(() => setPigeon(true), PIGEON_DELAY_MS);
  };

  return (
    <div className="love">
      <div className={`love-inner ${pigeon ? "dimmed" : ""}`}>
        {!said ? (
          <Ask id="love" question="So you love me?" dodge="no" onAnswer={yes} />
        ) : (
          <h1 className="display big love-msg">
            I love you <span className="accent nowrap">3000/365/24/7</span>
          </h1>
        )}
      </div>
      {pigeon && <GiftDrop onOpened={onGiftOpened} />}
    </div>
  );
}
