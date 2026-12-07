import Hero from "../components/Hero";
import Services from "../components/Services";
import WeeklyJobs from "../components/WeeklyJobs";
import PrintMethods from "../components/PrintMethods";
import DesignDesk from "../components/DesignDesk";
import Reviews from "../components/Reviews";
import VisitQuote from "../components/VisitQuote";

export default function HomePage({
  selectedService,
  onSelectService,
  onOpenQuote,
  onOpenLightbox,
  qtyInputRef,
  reduced,
}) {
  return (
    <>
      <Hero
        selectedService={selectedService}
        onSelectService={onSelectService}
        onOpenQuote={onOpenQuote}
        reduced={reduced}
      />
      <Services onQuoteService={onOpenQuote} />
      <WeeklyJobs />
      <PrintMethods reduced={reduced} />
      <DesignDesk onOpenLightbox={onOpenLightbox} />
      <Reviews />
      <VisitQuote
        selectedService={selectedService}
        onSelectService={onSelectService}
        qtyInputRef={qtyInputRef}
      />
    </>
  );
}
