import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';

// popup that asks before deleting
function ConfirmDialog({ title, message, confirmText, busy, onConfirm, onCancel }) {
  // close with the Esc key
  useEffect(() => {
    const handleKey = e => {
      if (e.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onCancel]);

  return (
    <div className="dialog-backdrop" onClick={onCancel}>
      <div
        className="dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-message"
        onClick={e => e.stopPropagation()}
      >
        <span className="dialog-icon">
          <AlertTriangle size={22} />
        </span>
        <h3 id="dialog-title">{title}</h3>
        <p id="dialog-message">{message}</p>

        <div className="dialog-actions">
          <button className="btn btn-light" onClick={onCancel} autoFocus>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={busy}>
            {busy ? 'Deleting...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
