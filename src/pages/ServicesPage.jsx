import Services from "../components/Services";
import DesignDesk from "../components/DesignDesk";

export default function ServicesPage({ onQuoteService, onOpenLightbox }) {
  return (
    <>
      <Services onQuoteService={onQuoteService} />
      <DesignDesk onOpenLightbox={onOpenLightbox} />
    </>
  );
}
