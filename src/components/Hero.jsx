import { useRef } from "react";
import { Link } from "react-router-dom";
import { SHOP, STARTER_CHIPS } from "../config/shop";
import Stage3D from "./Stage3D";
import { WhatsAppIcon } from "./Icons";

export default function Hero({
  selectedService,
  onSelectService,
  onOpenQuote,
  onHoverPreview,
  reduced,
}) {
  const heroRef = useRef(null);
  const activeChip =
    STARTER_CHIPS.find((c) => c.service === selectedService) || STARTER_CHIPS[0];

  const waHref = SHOP.whatsapp
    ? `https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
        "Hello Shanmukh Graphics & Prints, I would like a quote."
      )}`
    : "#";

  const handlePointerMove = (e) => {
    if (reduced || !heroRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const r = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty(
      "--hx",
      ((e.clientX - r.left) / r.width - 0.5).toFixed(3)
    );
    heroRef.current.style.setProperty(
      "--hy",
      ((e.clientY - r.top) / r.height - 0.5).toFixed(3)
    );
  };

  const handlePointerLeave = () => {
    if (!heroRef.current) return;
    heroRef.current.style.setProperty("--hx", "0");
    heroRef.current.style.setProperty("--hy", "0");
  };

  return (
    <section
      className="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="float-badges" aria-hidden="true">
        <span className="fb fb1">OFFSET</span>
        <span className="fb fb2">CMYK</span>
        <span className="fb fb3">FLEX</span>
        <span className="fb fb4">DIGITAL</span>
      </div>
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p className="hero-kicker">
              Printers &amp; Graphic Designers · Shapur Nagar, Hyderabad
            </p>
            <h1>
              Neat printing.
              <br />
              <span className="u">Honest prices.</span>
              <br />
              <span className="pc">Ready on time.</span>
            </h1>
            <p className="sub">
              That is what customers say about{" "}
              <strong>Shanmukh Graphics &amp; Prints</strong> in Shapur Nagar —
              visiting cards, flex banners, wedding invitations and full
              branding for local shops and families, designed and printed under
              one roof for 13 years.
            </p>

            <div className="starter">
              <div className="starter-head">
                <span>Start a job</span>
                <span>Job Docket</span>
              </div>
              <div className="chips" id="chips">
                {STARTER_CHIPS.map((chip) => {
                  const pressed = activeChip.service === chip.service;
                  return (
                    <button
                      key={chip.label}
                      className="chip"
                      type="button"
                      aria-pressed={pressed ? "true" : "false"}
                      onClick={() => onSelectService(chip.service)}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== "mouse" || !onHoverPreview) return;
                        onHoverPreview({
                          img: chip.img,
                          title: chip.label,
                          subtitle: chip.tell,
                          x: e.clientX,
                          y: e.clientY,
                        });
                      }}
                      onPointerMove={(e) => {
                        if (e.pointerType !== "mouse" || !onHoverPreview) return;
                        onHoverPreview((prev) =>
                          prev ? { ...prev, x: e.clientX, y: e.clientY } : prev
                        );
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType !== "mouse" || !onHoverPreview) return;
                        onHoverPreview(null);
                      }}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
              <dl className="docket">
                <div>
                  <dt>Printing</dt>
                  <dd id="docketService">{activeChip.service}</dd>
                </div>
                <div>
                  <dt>Tell us</dt>
                  <dd id="docketTell">{activeChip.tell}</dd>
                </div>
                <div>
                  <dt>Then</dt>
                  <dd id="docketNext">{activeChip.next}</dd>
                </div>
              </dl>
            </div>

            <div className="hero-cta">
              <button
                className="btn"
                type="button"
                id="heroQuote"
                onClick={() => onOpenQuote()}
              >
                Ask for a Price
              </button>
              {SHOP.whatsapp ? (
                <a
                  className="btn btn-line"
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={18} /> WhatsApp the Shop
                </a>
              ) : null}
              <Link className="btn btn-line" to="/services">
                See All Services
              </Link>
            </div>
            <p className="trust">
              <b>★ 4.9</b> from 24 ratings &nbsp;·&nbsp; 13 years in business
              &nbsp;·&nbsp; onsite + online appointments
            </p>
          </div>

          <figure className="hero-photo">
            <img
              className="stage-bg"
              src="/assets/press.jpg"
              alt="Offset printing press running a job"
            />
            <Stage3D
              selectedService={selectedService}
              onSelectService={onSelectService}
              reduced={reduced}
            />
            <span className="stage-hint">Drag to turn · Tap a printed job</span>
            <div className="stamp-badge" aria-hidden="true">
              <div>
                <b>4.9 ★</b>
                <span>24 Ratings</span>
              </div>
            </div>
            <figcaption>
              <span>Cards · Invitations · Banners · Mugs</span>
              <span>Offset · Digital · Screen</span>
            </figcaption>
          </figure>
        </div>

        <div className="index-strip" aria-label="Service index">
          <Link to="/services">Visiting Cards</Link>
          <span>✦</span>
          <Link to="/services">Flex &amp; Banners</Link>
          <span>✦</span>
          <Link to="/services">Wedding Invitations</Link>
          <span>✦</span>
          <Link to="/services">Brochures &amp; Flyers</Link>
          <span>✦</span>
          <Link to="/services">Stickers &amp; Labels</Link>
          <span>✦</span>
          <Link to="/services">Calendars &amp; Diaries</Link>
          <span>✦</span>
          <Link to="/services">Logo Design</Link>
          <span>✦</span>
          <Link to="/services">Binding</Link>
        </div>
      </div>
    </section>
  );
}
