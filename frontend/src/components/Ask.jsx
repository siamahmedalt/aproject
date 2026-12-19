import Button3D from "./Button3D.jsx";
import RunawayButton from "./RunawayButton.jsx";

/**
 * A question with Yes and No. `dodge` says which button runs away from the
 * cursor ("yes" or "no"); the other one works normally and calls `onAnswer`.
 */
export default function Ask({ question, dodge = "no", onAnswer, id }) {
  const yes =
    dodge === "yes" ? (
      <RunawayButton label="Yes" variant="primary" testId={`${id}-yes`} />
    ) : (
      <Button3D variant="primary" className="pulse" data-testid={`${id}-yes`} onClick={(e) => onAnswer("yes", e)}>
        Yes
      </Button3D>
    );
  const no =
    dodge === "no" ? (
      <RunawayButton label="No" variant="soft" testId={`${id}-no`} />
    ) : (
      <Button3D variant="soft" className="pulse-soft" data-testid={`${id}-no`} onClick={(e) => onAnswer("no", e)}>
        No
      </Button3D>
    );

  return (
    <div className="ask">
      <h2 className="ask-q">{question}</h2>
      <div className="choices">
        {yes}
        {no}
      </div>
    </div>
  );
}
