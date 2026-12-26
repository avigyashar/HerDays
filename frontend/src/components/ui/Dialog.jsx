import { useEffect, useRef } from "react";
import CloseButton from "./CloseButton.jsx";

// The native dialog element traps focus, closes on Escape and returns focus afterwards.
export default function Dialog({ title, className = "", onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} className={className} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <div className="flex items-start justify-between gap-4">
        <h2>{title}</h2>
        <CloseButton onClick={onClose} />
      </div>
      {children}
    </dialog>
  );
}
