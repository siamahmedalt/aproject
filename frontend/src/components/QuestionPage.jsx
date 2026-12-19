import { motion } from "motion/react";
import Button3D from "./Button3D.jsx";
import RunawayNo from "./RunawayNo.jsx";
import WavyText from "./WavyText.jsx";

export default function QuestionPage({ onYes }) {
  return (
    <motion.section
      className="page page-question"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="hero">
        <p className="brand">Farasha</p>
        <h1 className="title">
          <WavyText text="Do you" />
          <br />
          <WavyText text="miss me?" delay={0.4} />
        </h1>
        <p className="subtitle">Think carefully… there is only one right answer.</p>
        <div className="choices">
          <Button3D variant="primary" className="pulse" onClick={onYes}>
            Yes
          </Button3D>
          <RunawayNo />
        </div>
      </div>
    </motion.section>
  );
}
