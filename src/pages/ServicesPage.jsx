import Services from "../components/Services";
import DesignDesk from "../components/DesignDesk";

export default function ServicesPage({
  onQuoteService,
  onOpenLightbox,
  onHoverPreview,
}) {
  return (
    <>
      <Services
        onQuoteService={onQuoteService}
        onHoverPreview={onHoverPreview}
        onOpenLightbox={onOpenLightbox}
      />
      <DesignDesk onOpenLightbox={onOpenLightbox} />
    </>
  );
}
