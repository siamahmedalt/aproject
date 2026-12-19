import { useEffect, useState } from "react";
import { reduceMotion } from "../effects.js";

/** Reveals text a few letters at a time; the whole message takes at most ~4 s. */
export default function Typewriter({ text, className }) {
  const [shown, setShown] = useState(reduceMotion ? text.length : 0);

  useEffect(() => {
    if (reduceMotion) return;
    const step = Math.max(1, Math.ceil(text.length / 160));
    const id = setInterval(() => {
      setShown((n) => {
        if (n >= text.length) {
          clearInterval(id);
          return n;
        }
        return n + step;
      });
    }, 25);
    return () => clearInterval(id);
  }, [text]);

  return (
    <div className={className} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, shown)}</span>
      {shown < text.length && <span className="caret" aria-hidden="true" />}
    </div>
  );
}
