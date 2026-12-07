import PrintMethods from "../components/PrintMethods";
import DesignDesk from "../components/DesignDesk";

export default function PrintTypesPage({ reduced, onOpenLightbox }) {
  return (
    <>
      <PrintMethods reduced={reduced} />
      <DesignDesk onOpenLightbox={onOpenLightbox} />
    </>
  );
}
