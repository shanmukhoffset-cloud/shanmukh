import { useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SITE_MAINTENANCE_ERROR } from "./config/shop";
import { useMotionEffects, useReducedMotion } from "./hooks/useMotionEffects";
import SiteError from "./components/SiteError";
import Topbar from "./components/Topbar";
import Masthead from "./components/Masthead";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Lightbox from "./components/Lightbox";
import QuoteModal from "./components/QuoteModal";
import FloatingContact from "./components/FloatingContact";
import WelcomeScreen from "./components/WelcomeScreen";
import HoverPreview from "./components/HoverPreview";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import WeeklyJobsPage from "./pages/WeeklyJobsPage";
import PrintTypesPage from "./pages/PrintTypesPage";
import ReviewsPage from "./pages/ReviewsPage";
import VisitPage from "./pages/VisitPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsPage from "./pages/TermsPage";

const ROUTE_META = {
  "/": {
    title: "Printers in Shapur Nagar, Hyderabad | Shanmukh Graphics & Prints",
    description:
      "Printers in Shapur Nagar, Hyderabad. Visiting cards, bill books, flex banners, wedding cards, ID cards, stamps, photo frames & logo design. 4.9★ rated.",
  },
  "/services": {
    title: "Services & Price List | Shanmukh Graphics & Prints",
    description:
      "Visiting cards, bill books, flex banners, brochures, wedding cards, stickers, photo frames, ID cards, stamps & logo design in Shapur Nagar.",
  },
  "/weekly-jobs": {
    title: "Weekly Print Jobs | Shanmukh Graphics & Prints",
    description:
      "Wedding invitations, shop opening flex banners, and complete new business printing kits in Shapur Nagar, Hyderabad.",
  },
  "/print-types": {
    title: "Digital, Offset, Screen & Flex | Shanmukh Graphics & Prints",
    description:
      "We match Digital, Offset, Screen, and Flex & Vinyl printing to your job and quantity for crisp, cost-effective results.",
  },
  "/reviews": {
    title: "Customer Reviews (4.9★) | Shanmukh Graphics & Prints",
    description:
      "Rated 4.9★ from 24 reviews over 13+ years in Shapur Nagar, Hyderabad for neat work, honest prices, and on-time delivery.",
  },
  "/visit": {
    title: "Visit & Order | Shanmukh Graphics & Prints, Shapur Nagar",
    description:
      "Visit Nawaz Reddy Complex, Shapur Nagar, Hyderabad or call +91 99666 42608 for instant printing quotes on WhatsApp.",
  },
  "/privacy-policy": {
    title: "Privacy & Security Policy | Shanmukh Graphics & Prints",
    description:
      "How Shanmukh Graphics & Prints protects your contact details and print artwork.",
  },
  "/terms": {
    title: "Terms & Print Policies | Shanmukh Graphics & Prints",
    description:
      "Quotations, proof approval, colour tolerance, and print policies at Shanmukh Graphics & Prints.",
  },
};

export default function App() {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  useMotionEffects(reduced, pathname);

  const [selectedService, setSelectedService] = useState(
    "Visiting / Business Cards"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [hoverPreview, setHoverPreview] = useState(null);
  const qtyInputRef = useRef(null);

  useEffect(() => {
    if (SITE_MAINTENANCE_ERROR) {
      document.title = "503 — Service Unavailable";
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    setMenuOpen(false);
    setQuoteOpen(false);
    setHoverPreview(null);

    const meta = ROUTE_META[pathname] || ROUTE_META["/"];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.description);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) {
      canonEl.setAttribute(
        "href",
        `https://www.shanmukhgraphics.in${pathname === "/" ? "/" : pathname}`
      );
    }
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
        setMenuOpen(false);
        setQuoteOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleOpenQuote = (service) => {
    if (typeof service === "string" && service) {
      setSelectedService(service);
    }
    setQuoteOpen(true);
  };

  if (SITE_MAINTENANCE_ERROR) {
    return <SiteError />;
  }

  return (
    <>
      <WelcomeScreen reduced={reduced} />
      <Topbar />
      <Masthead reduced={reduced} />
      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onOpenQuote={handleOpenQuote}
      />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                selectedService={selectedService}
                onSelectService={setSelectedService}
                onOpenQuote={handleOpenQuote}
                onOpenLightbox={setLightboxItem}
                onHoverPreview={setHoverPreview}
                qtyInputRef={qtyInputRef}
                reduced={reduced}
              />
            }
          />
          <Route
            path="/services"
            element={
              <ServicesPage
                onQuoteService={handleOpenQuote}
                onOpenLightbox={setLightboxItem}
                onHoverPreview={setHoverPreview}
              />
            }
          />
          <Route
            path="/weekly-jobs"
            element={
              <WeeklyJobsPage
                reduced={reduced}
                onOpenLightbox={setLightboxItem}
              />
            }
          />
          <Route
            path="/print-types"
            element={
              <PrintTypesPage
                reduced={reduced}
                onOpenLightbox={setLightboxItem}
              />
            }
          />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route
            path="/visit"
            element={
              <VisitPage
                selectedService={selectedService}
                onSelectService={setSelectedService}
                qtyInputRef={qtyInputRef}
              />
            }
          />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route
            path="*"
            element={
              <HomePage
                selectedService={selectedService}
                onSelectService={setSelectedService}
                onOpenQuote={handleOpenQuote}
                onOpenLightbox={setLightboxItem}
                qtyInputRef={qtyInputRef}
                reduced={reduced}
              />
            }
          />
        </Routes>
      </main>
      <Footer onOpenQuote={handleOpenQuote} />
      <FloatingContact />
      <HoverPreview preview={hoverPreview} />
      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        selectedService={selectedService}
        onSelectService={setSelectedService}
      />
    </>
  );
}
