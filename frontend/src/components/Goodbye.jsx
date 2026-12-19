/** The website "closes": curtains draw shut and the goodbye message stays. */
export default function Goodbye() {
  return (
    <div className="goodbye" role="status">
      <div className="curtain left" aria-hidden="true" />
      <div className="curtain right" aria-hidden="true" />
      <div className="goodbye-card">
        <p className="eyebrow">Goodbye for now, Bou</p>
        <h1 className="display big">
          Let's do <span className="accent">porda</span> and get married soon
        </h1>
        <p className="goodbye-sign">With all my love 💍</p>
      </div>
    </div>
  );
}
