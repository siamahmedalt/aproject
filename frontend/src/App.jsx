import { useEffect, useRef, useState } from "react";
import Flyers from "./components/Flyers.jsx";
import Greeting from "./components/Greeting.jsx";
import Ask from "./components/Ask.jsx";
import InfinityPage from "./components/InfinityPage.jsx";
import LovePage from "./components/LovePage.jsx";
import LetterPage from "./components/LetterPage.jsx";
import Goodbye from "./components/Goodbye.jsx";
import { startSparkleTrail, celebrate } from "./effects.js";

export const STEPS = ["greet", "miss", "infinity", "forget", "love", "letter", "goodbye"];
export const LEAVE_MS = 600;

export default function App() {
  const [step, setStep] = useState("greet");
  const [leaving, setLeaving] = useState(false);
  const timer = useRef(null);

  useEffect(() => startSparkleTrail(), []);
  useEffect(() => () => clearTimeout(timer.current), []);

  // fade the current page out, then show the next one
  const go = (next) => {
    if (leaving) return;
    setLeaving(true);
    timer.current = setTimeout(() => {
      setStep(next);
      setLeaving(false);
    }, LEAVE_MS);
  };

  const pop = (e) => {
    const r = e?.currentTarget?.getBoundingClientRect?.();
    if (r) celebrate(r.left + r.width / 2, r.top + r.height / 2);
  };

  let page;
  switch (step) {
    case "greet":
      page = <Greeting onNext={() => go("miss")} />;
      break;
    case "miss":
      page = (
        <div className="center-col">
          <p className="eyebrow">A tiny question</p>
          <Ask id="miss" question="Do you miss me?" dodge="no" onAnswer={(_a, e) => { pop(e); go("infinity"); }} />
        </div>
      );
      break;
    case "infinity":
      page = <InfinityPage onNext={() => go("forget")} />;
      break;
    case "forget":
      page = (
        <div className="center-col">
          <p className="eyebrow">Be honest</p>
          <Ask id="forget" question="Did you forget me already?" dodge="yes" onAnswer={() => go("love")} />
        </div>
      );
      break;
    case "love":
      page = <LovePage onGiftOpened={() => go("letter")} />;
      break;
    case "letter":
      page = <LetterPage onDone={() => go("goodbye")} />;
      break;
    default:
      page = <Goodbye />;
  }

  return (
    <div className="app">
      <Flyers butterflies={12} hearts={14} pigeons={8} />
      <main>
        <section key={step} className={`page page-${step} ${leaving ? "leaving" : ""}`} data-step={step}>
          {page}
        </section>
      </main>
    </div>
  );
}
