import Button3D from "./Button3D.jsx";
import { MAX_CHARS } from "../config.js";

const fmt = (n) => n.toLocaleString("en-US");

/** Reply textarea inside the letter. State lives in the letter so it can send on time-out. */
export default function ReplyBox({ text, onText, status, onSend }) {
  const sent = status.kind === "sent";
  const submit = (e) => {
    e.preventDefault();
    onSend();
  };
  return (
    <form className="reply" onSubmit={submit}>
      <label htmlFor="reply-text" className="reply-label">Write back to me</label>
      <textarea
        id="reply-text"
        value={text}
        maxLength={MAX_CHARS}
        rows={4}
        disabled={sent || status.kind === "sending"}
        placeholder="Type anything you want to say…"
        onChange={(e) => onText(e.target.value.slice(0, MAX_CHARS))}
      />
      <div className="reply-foot">
        <span className={`reply-count ${text.length >= MAX_CHARS ? "full" : ""}`}>
          {fmt(text.length)} / {fmt(MAX_CHARS)}
        </span>
        <Button3D type="submit" variant="primary" size="small" disabled={status.kind === "sending" || sent}>
          {sent ? "Sent ✓" : "Send"}
        </Button3D>
      </div>
      <p className={`reply-status ${status.kind}`} role="status">
        {status.message || "Anything you type is sent automatically when the time is up."}
      </p>
    </form>
  );
}
