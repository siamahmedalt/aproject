/** Splits text into letters that bounce in a wave. */
export default function WavyText({ text, className = "", delay = 0, as: Tag = "span" }) {
  return (
    <Tag className={`wavy ${className}`} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="wavy-ch"
          style={{ animationDelay: `${delay + i * 0.06}s, ${delay + i * 0.06 + 0.6}s` }}
        >
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </Tag>
  );
}
