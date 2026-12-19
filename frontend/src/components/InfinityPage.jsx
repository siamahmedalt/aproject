import { useEffect, useState } from "react";
import Ask from "./Ask.jsx";
import { burstConfetti } from "../effects.js";

export const ASK_NEXT_DELAY_MS = 1500;

/** "I missed you infinity", then "Do you want to go to the next page?" */
export default function InfinityPage({ onNext }) {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    burstConfetti(window.innerWidth / 2, window.innerHeight / 3, 140);
    const id = setTimeout(() => setAsk(true), ASK_NEXT_DELAY_MS);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="infinity">
      <h1 className="display big">
        I missed you <span className="accent">infinity</span>
        <span className="inf-mark" aria-hidden="true">∞</span>
      </h1>
      <div className={`reveal ${ask ? "in" : ""}`}>
        {ask && <Ask id="next" question="Do you want to go to the next page?" dodge="no" onAnswer={onNext} />}
      </div>
    </div>
  );
}
