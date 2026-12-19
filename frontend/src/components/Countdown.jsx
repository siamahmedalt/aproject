import { useEffect, useState } from "react";

const fmt = (ms) => {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** Thin line that vanishes from right to left over `seconds`, then calls onDone. */
export default function Countdown({ seconds, onDone }) {
  const total = seconds * 1000;
  const [left, setLeft] = useState(total);

  useEffect(() => {
    const end = Date.now() + total;
    const tick = setInterval(() => setLeft(Math.max(0, end - Date.now())), 250);
    const done = setTimeout(() => {
      setLeft(0);
      onDone();
    }, total);
    return () => {
      clearInterval(tick);
      clearTimeout(done);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  return (
    <>
      <div className="timer-track" aria-hidden="true">
        <div className="timer-line" style={{ animationDuration: `${total}ms` }} />
      </div>
      {left > 0 && (
        <p className="timer-text" role="timer" aria-label={`${fmt(left)} left`}>
          {fmt(left)}
        </p>
      )}
    </>
  );
}
