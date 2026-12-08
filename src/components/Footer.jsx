import { Link } from "react-router-dom";
import { SHOP } from "../config/shop";
import { PhoneIcon } from "./Icons";

export default function Footer({ onOpenQuote }) {
  const phoneHref = SHOP.phone
    ? `tel:${SHOP.phone.replace(/[^+\d]/g, "")}`
    : "#";

  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <img
              className="foot-logo"
              src="/assets/logo.jpg"
              alt="Shanmukh Graphics & Prints logo"
              loading="lazy"
            />
            <p className="name">SHANMUKH</p>
            <p className="sub">Graphics &amp; Prints</p>
            <p>
              Print and graphic design in Shapur Nagar, Hyderabad — cards to
              banners, designed and finished under one roof.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/weekly-jobs">Weekly Jobs</Link>
              </li>
              <li>
                <Link to="/print-types">Print Types</Link>
              </li>
              <li>
                <Link to="/reviews">Reviews</Link>
              </li>
              <li>
                <Link to="/visit">Visit &amp; Order</Link>
              </li>
              <li>
                <Link to="/privacy-policy">Privacy &amp; Security</Link>
              </li>
              <li>
                <Link to="/terms">Terms &amp; Policies</Link>
              </li>
              <li>
                <button
                  type="button"
                  className="foot-quote-link"
                  onClick={() => onOpenQuote()}
                >
                  Get a Quote
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4>Popular Jobs</h4>
            <ul>
              <li>Visiting &amp; business cards</li>
              <li>Flex, banner &amp; vinyl</li>
              <li>Wedding invitations</li>
              <li>Brochures &amp; flyers</li>
              <li>Stickers &amp; labels</li>
            </ul>
          </div>
          <div>
            <h4>The Shop</h4>
            <ul>
              <li>
                {SHOP.mapUrl ? (
                  <a
                    href={SHOP.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {SHOP.address || "Shapur Nagar, Hyderabad"}
                  </a>
                ) : (
                  SHOP.address || "Shapur Nagar, Hyderabad"
                )}
              </li>
              {SHOP.phone ? (
                <li>
                  <a className="inline-icon-link" href={phoneHref}>
                    <PhoneIcon size={14} /> {SHOP.phone}
                  </a>
                </li>
              ) : null}
              {SHOP.hours ? <li>{SHOP.hours}</li> : null}
              <li>★ 4.9 · 24 ratings</li>
              <li>13 years in business</li>
              <li>Onsite + online appointments</li>
            </ul>
          </div>
        </div>
        <div className="foot-bar">
          <span>© 2026 Shanmukh Graphics &amp; Prints</span>
          <span className="foot-legal">
            <Link to="/privacy-policy">Privacy &amp; Security</Link> ·{" "}
            <Link to="/terms">Terms &amp; Policies</Link>
          </span>
          <span>Digital · Offset · Screen · Flex · Vinyl</span>
        </div>
        <div className="foot-credit">
          Developed by <strong>Lohith Sripada</strong> ·{" "}
          <a href="tel:8374446877">8374446877</a> /{" "}
          <a href="tel:6301865010">6301865010</a>
        </div>
      </div>
    </footer>
  );
}
