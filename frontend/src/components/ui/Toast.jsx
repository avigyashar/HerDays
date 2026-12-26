import { useEffect } from "react";
import CloseButton from "./CloseButton.jsx";

export default function Toast({ message, onDone }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDone, 3000);
    return () => clearTimeout(timer);
  }, [message, onDone]);

  return <div className="toast-area" role="status">{message && <div className="toast">{message}<CloseButton onClick={onDone} label="Dismiss message" /></div>}</div>;
}
