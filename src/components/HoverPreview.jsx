export default function HoverPreview({ preview }) {
  if (!preview) return null;

  const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const cardW = 264;
  const cardH = 240;

  const left =
    preview.x + 22 + cardW > vw ? Math.max(12, preview.x - cardW - 18) : preview.x + 22;
  const top = Math.max(12, Math.min(preview.y - cardH / 2, vh - cardH - 12));

  return (
    <div
      className="hover-preview"
      style={{ left: `${left}px`, top: `${top}px` }}
      aria-hidden="true"
    >
      <img src={preview.img} alt="" />
      <div className="hover-preview-cap">
        <strong>{preview.title}</strong>
        {preview.subtitle ? <span>{preview.subtitle}</span> : null}
      </div>
    </div>
  );
}
