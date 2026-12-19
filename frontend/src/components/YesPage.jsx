import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Button3D from "./Button3D.jsx";
import GiftDrop from "./GiftDrop.jsx";
import Letter from "./Letter.jsx";
import { celebrate, burstConfetti } from "../effects.js";

const CHOICES = [
  { label: "Impressively good", reply: "Impressively good?! I'm so proud of you!", emoji: "🎉" },
  { label: "Extremely good", reply: "Extremely good! That makes my heart dance!", emoji: "💃" },
  { label: "Good to go", reply: "Good to go! Love that energy!", emoji: "✨" },
];

export const LIFE_DELAY_MS = 1500;
export const PIGEON_DELAY_MS = 3000;

export default function YesPage() {
  const [showLife, setShowLife] = useState(false);
  const [picked, setPicked] = useState(null);
  const [stage, setStage] = useState("idle"); // idle → pigeon → letter
  const timers = useRef([]);

  useEffect(() => {
    burstConfetti(window.innerWidth / 2, window.innerHeight / 3, 140);
    timers.current.push(setTimeout(() => setShowLife(true), LIFE_DELAY_MS));
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  const pick = (choice, e) => {
    if (picked) return;
    setPicked(choice);
    const r = e.currentTarget.getBoundingClientRect();
    celebrate(r.left + r.width / 2, r.top + r.height / 2);
    timers.current.push(setTimeout(() => setStage("pigeon"), PIGEON_DELAY_MS));
  };

  return (
    <motion.section
      className="page page-yes"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className={`yes-wrap ${stage !== "idle" ? "dimmed" : ""}`}>
        <h1 className="big-know" aria-label="I KNOW!!!">
          {Array.from("I KNOW!!!").map((ch, i) => (
            <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 0.07}s` }}>
              {ch === " " ? "\u00a0" : ch}
            </span>
          ))}
        </h1>
        <h2 className="missed-too">I missed you too!!</h2>

        <AnimatePresence>
          {showLife && (
            <motion.div
              className="life"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 16 }}
            >
              <p className="life-q">How's your life been lately?</p>
              <div className="life-choices">
                {CHOICES.map((c, i) => (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, y: 30, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.15 + i * 0.12, type: "spring", stiffness: 220, damping: 14 }}
                  >
                    <Button3D
                      variant={picked === c ? "hot" : "primary"}
                      className="btn-life"
                      disabled={picked && picked !== c}
                      onClick={(e) => pick(c, e)}
                    >
                      {c.label}
                    </Button3D>
                  </motion.div>
                ))}
              </div>
              <AnimatePresence>
                {picked && (
                  <motion.p
                    className="life-answer"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 12 }}
                  >
                    {picked.reply} <span className="emoji">{picked.emoji}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {stage === "pigeon" && <GiftDrop onOpened={() => setStage("letter")} />}
      {stage === "letter" && <Letter />}
    </motion.section>
  );
}
