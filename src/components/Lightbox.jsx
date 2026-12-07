import { useEffect, useRef } from "react";

export default function Lightbox({ item, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (item && closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
  }, [item]);

  return (
    <div
      className={`lightbox${item ? " open" : ""}`}
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={closeBtnRef}
        className="close"
        id="lightboxClose"
        type="button"
        aria-label="Close image viewer"
        onClick={onClose}
      >
        ✕
      </button>
      {item ? (
        <figure>
          <img id="lightboxImg" src={item.src} alt={item.alt} />
          <figcaption id="lightboxCaption">{item.caption}</figcaption>
        </figure>
      ) : (
        <figure>
          <img id="lightboxImg" alt="" />
          <figcaption id="lightboxCaption" />
        </figure>
      )}
    </div>
  );
}
