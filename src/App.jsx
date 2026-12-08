import { useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useMotionEffects, useReducedMotion } from "./hooks/useMotionEffects";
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
    window.scrollTo({ top: 0, behavior: "auto" });
    setMenuOpen(false);
    setQuoteOpen(false);
    setHoverPreview(null);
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
