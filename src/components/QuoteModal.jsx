import { useEffect, useRef } from "react";
import QuoteForm from "./QuoteForm";

export default function QuoteModal({
  open,
  onClose,
  selectedService,
  onSelectService,
}) {
  const qtyRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      qtyRef.current?.focus();
    }, 50);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="quote-modal open"
      role="dialog"
      aria-modal="true"
      aria-label="Request a quote"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="quote-modal-box">
        <button
          className="quote-modal-close"
          type="button"
          aria-label="Close quote form"
          onClick={onClose}
        >
          ✕
        </button>
        <QuoteForm
          selectedService={selectedService}
          onSelectService={onSelectService}
          qtyInputRef={qtyRef}
          idPrefix="qm"
          className="ticket"
        />
      </div>
    </div>
  );
}
