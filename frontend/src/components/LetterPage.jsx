import { useRef, useState } from "react";
import Countdown from "./Countdown.jsx";
import Typewriter from "./Typewriter.jsx";
import ReplyBox from "./ReplyBox.jsx";
import config, { MAX_CHARS } from "../config.js";
import { sendReply } from "../api.js";
import { celebrate } from "../effects.js";

/** The opened letter. After `config.letterSeconds` the website says goodbye. */
export default function LetterPage({ onDone }) {
  const message = String(config.giftMessage || "").slice(0, MAX_CHARS);
  const [text, setText] = useState("");
  const [status, setStatus] = useState({ kind: "idle", message: "" });
  const textRef = useRef("");
  const statusRef = useRef(status);
  textRef.current = text;
  statusRef.current = status;

  const send = async (auto = false) => {
    const msg = textRef.current.trim();
    if (!msg) {
      if (!auto) setStatus({ kind: "error", message: "Please write something first." });
      return;
    }
    if (statusRef.current.kind === "sent" || statusRef.current.kind === "sending") return;
    setStatus({ kind: "sending", message: "Sending…" });
    try {
      await sendReply(msg);
      setStatus({ kind: "sent", message: "Your message was delivered 💌" });
      if (!auto) celebrate(window.innerWidth / 2, window.innerHeight * 0.7);
    } catch (err) {
      setStatus({ kind: "error", message: `Couldn't send it: ${err.message}. Please try again.` });
    }
  };

  const timeUp = async () => {
    await send(true); // deliver an unsent draft before closing
    onDone();
  };

  return (
    <div className="letter" role="dialog" aria-labelledby="letter-title">
      <Countdown seconds={config.letterSeconds} onDone={timeUp} />
      <span className="seal" aria-hidden="true">♥</span>
      <h2 id="letter-title" className="letter-title">A letter for you</h2>
      <Typewriter text={message} className="letter-body" />
      <ReplyBox text={text} onText={setText} status={status} onSend={() => send(false)} />
    </div>
  );
}
