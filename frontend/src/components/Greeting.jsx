import { useEffect, useState } from "react";
import Button3D from "./Button3D.jsx";

export const GREETING_LINES = ["a.k.a. Tuktuki", "a.k.a. Nam Ji Hyun", "notably regarded as Bou!!"];
const STEP_MS = 900;

/** Page 1: the greeting. Lines appear one by one, then a button continues. */
export default function Greeting({ onNext }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown > GREETING_LINES.length) return;
    const id = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 1100 : STEP_MS);
    return () => clearTimeout(id);
  }, [shown]);

  return (
    <div className="greeting">
      <p className="eyebrow">Farasha</p>
      <h1 className="display">
        Hi <span className="accent">Butterfly</span>
      </h1>
      <ul className="aka">
        {GREETING_LINES.map((line, i) => (
          <li key={line} className={i < shown ? "in" : ""} aria-hidden={i >= shown}>
            {line}
          </li>
        ))}
      </ul>
      <div className={`continue ${shown > GREETING_LINES.length ? "in" : ""}`}>
        <Button3D variant="primary" onClick={onNext} disabled={shown <= GREETING_LINES.length}>
          Continue
        </Button3D>
      </div>
    </div>
  );
}
