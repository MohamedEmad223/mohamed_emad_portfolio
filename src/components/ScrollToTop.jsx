import { ArrowUp } from "lucide-react";

/* Floating button that scrolls back to the top; only shown when `show` is true. */
export function ScrollToTop({ show, label }) {
  if (!show) return null;
  return (
    <button className="to-top" aria-label={label} onClick={() => window.scrollTo({ top: 0 })}><ArrowUp size={20} /></button>
  );
}
