import VisitQuote from "../components/VisitQuote";

export default function VisitPage({
  selectedService,
  onSelectService,
  qtyInputRef,
}) {
  return (
    <VisitQuote
      selectedService={selectedService}
      onSelectService={onSelectService}
      qtyInputRef={qtyInputRef}
    />
  );
}
