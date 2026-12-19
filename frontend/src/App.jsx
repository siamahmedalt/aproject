import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import Flyers from "./components/Flyers.jsx";
import QuestionPage from "./components/QuestionPage.jsx";
import YesPage from "./components/YesPage.jsx";
import { startSparkleTrail } from "./effects.js";

export default function App() {
  const [page, setPage] = useState("question");

  useEffect(() => startSparkleTrail(), []);

  return (
    <div className="app">
      {page === "question" ? <Flyers butterflies={6} pigeons={3} /> : <Flyers butterflies={14} pigeons={14} />}
      <main>
        <AnimatePresence mode="wait">
          {page === "question" ? (
            <QuestionPage key="q" onYes={() => setPage("yes")} />
          ) : (
            <YesPage key="y" />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
