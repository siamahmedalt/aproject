import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { createPortal } from "react-dom";
import Button3D from "./Button3D.jsx";
import Countdown from "./Countdown.jsx";
import Typewriter from "./Typewriter.jsx";
import ReplyForm from "./ReplyForm.jsx";
import NoAnimation from "./NoAnimation.jsx";
import config, { MAX_CHARS } from "../config.js";

/** The opened gift: message, 3-minute countdown, then "Do you have anything to say?". */
export default function Letter() {
  const [step, setStep] = useState("reading"); // reading → ask → reply | no
  const message = String(config.giftMessage || "").slice(0, MAX_CHARS);

  if (step === "no") {
    return createPortal(
      <motion.div className="no-stage" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <NoAnimation />
      </motion.div>,
      document.body
    );
  }

  return (
    <motion.div
      className="letter"
      role="dialog"
      aria-labelledby="letter-title"
      initial={{ opacity: 0, scale: 0.5, rotate: -6, y: 80 }}
      animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
      transition={{ type: "spring", stiffness: 160, damping: 15 }}
    >
      <Countdown seconds={config.countdownSeconds} onDone={() => setStep("ask")} />
      <span className="seal" aria-hidden="true">♥</span>
      <h3 id="letter-title" className="letter-title">A message for you</h3>
      <Typewriter text={message} className="letter-body" />

      <AnimatePresence mode="wait">
        {step === "ask" && (
          <motion.div
            key="ask"
            className="say"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <p className="say-q">Do you have anything to say?</p>
            <div className="choices">
              <Button3D variant="primary" size="small" onClick={() => setStep("reply")}>Yes</Button3D>
              <Button3D variant="soft" size="small" onClick={() => setStep("no")}>No</Button3D>
            </div>
          </motion.div>
        )}
        {step === "reply" && (
          <motion.div key="reply" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <ReplyForm />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
