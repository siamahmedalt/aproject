/*
 * Shown when the visitor answers "No" to "Do you have anything to say?".
 * Replace this component with your own animation later.
 */
export default function NoAnimation() {
  return (
    <div className="no-placeholder">
      <span className="no-heart" aria-hidden="true">💗</span>
      <p>That's okay. See you soon!</p>
    </div>
  );
}
