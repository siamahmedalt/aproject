import { useState } from "react";
import Button3D from "./Button3D.jsx";
import { MAX_CHARS } from "../config.js";
import { sendReply } from "../api.js";
import { celebrate } from "../effects.js";

const fmt = (n) => n.toLocaleString("en-US");

export default function ReplyForm() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState({ kind: "idle", message: "" });

  const submit = async (e) => {
    e.preventDefault();
    const message = text.trim();
    if (!message) {
      setStatus({ kind: "error", message: "Please write something first." });
      return;
    }
    setStatus({ kind: "sending", message: "Sending…" });
    try {
      await sendReply(message);
      setStatus({ kind: "sent", message: "Your message was delivered 💌" });
      celebrate(window.innerWidth / 2, window.innerHeight * 0.7);
    } catch (err) {
      setStatus({ kind: "error", message: `Couldn't send it: ${err.message}. Please try again.` });
    }
  };

  const sent = status.kind === "sent";

  return (
    <form className="reply" onSubmit={submit}>
      <label htmlFor="reply-text" className="reply-label">Write your reply</label>
      <textarea
        id="reply-text"
        value={text}
        maxLength={MAX_CHARS}
        rows={7}
        disabled={sent}
        placeholder="Type anything you want to say…"
        onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
        autoFocus
      />
      <div className="reply-foot">
        <span className={`reply-count ${text.length >= MAX_CHARS ? "full" : ""}`}>
          {fmt(text.length)} / {fmt(MAX_CHARS)}
        </span>
        <Button3D type="submit" variant="primary" size="small" disabled={status.kind === "sending" || sent}>
          {sent ? "Sent ✓" : "Send 💌"}
        </Button3D>
      </div>
      <p className={`reply-status ${status.kind}`} role="status">{status.message}</p>
    </form>
  );
}
