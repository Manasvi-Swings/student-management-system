import { CheckCircle2 } from 'lucide-react';

// message in the bottom corner after add / edit / delete
// the outer div is always there so screen readers read the new message
function Toast({ message }) {
  return (
    <div className="toast-area" role="status" aria-live="polite">
      {message && (
        <div className="toast">
          <CheckCircle2 size={18} />
          {message}
        </div>
      )}
    </div>
  );
}

export default Toast;
