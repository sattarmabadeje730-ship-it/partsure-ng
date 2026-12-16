import { useState, useId } from "react";
export default function FAQItem({ q, a }) {
  const [o, setO] = useState(false);
  const id = useId();
  return (
    <div className="faq">
      <button aria-expanded={o} aria-controls={id} onClick={() => setO(!o)}>
        <span>{q}</span>
        <span aria-hidden>{o ? "−" : "+"}</span>
      </button>
      {o && (
        <div id={id}>
          <p>{a}</p>
        </div>
      )}
    </div>
  );
}
