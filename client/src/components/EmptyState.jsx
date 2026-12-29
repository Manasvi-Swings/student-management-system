// shown when a list has nothing to show, with a button for the next step
function EmptyState({ icon, title, text, action }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      {action}
    </div>
  );
}

export default EmptyState;
