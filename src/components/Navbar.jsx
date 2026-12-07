import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { SHOP } from "../config/shop";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

const NAV_ITEMS = [
  { to: "/", num: "00", label: "Home", end: true },
  { to: "/services", num: "01", label: "Services" },
  { to: "/weekly-jobs", num: "02", label: "Weekly Jobs" },
  { to: "/print-types", num: "03", label: "Print Types" },
  { to: "/reviews", num: "04", label: "Reviews" },
  { to: "/visit", num: "05", label: "Visit" },
];

export default function Navbar({ menuOpen, setMenuOpen, onOpenQuote }) {
  const phoneHref = SHOP.phone
    ? `tel:${SHOP.phone.replace(/[^+\d]/g, "")}`
    : "#";
  const waHref = SHOP.whatsapp
    ? `https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
        "Hello Shanmukh Graphics & Prints, I would like a quote."
      )}`
    : "#";

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <div className="wrap">
          <div className="nav-left">
            <Link
              className="nav-brand"
              to="/"
              aria-label="Shanmukh Graphics & Prints home"
            >
              <img src="/assets/logo.jpg" alt="Shanmukh Graphics & Prints" />
            </Link>
            {SHOP.phone ? (
              <a className="nav-call" href={phoneHref}>
                <PhoneIcon size={16} /> <span>{SHOP.phone}</span>
              </a>
            ) : null}
            {SHOP.whatsapp ? (
              <a
                className="nav-wa"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Shanmukh Graphics & Prints"
              >
                <WhatsAppIcon size={15} /> WhatsApp
              </a>
            ) : null}
          </div>
          <nav aria-label="Main">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? "active" : undefined)}
              >
                <i>{item.num}</i>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button
            className="nav-quote"
            type="button"
            onClick={() => onOpenQuote()}
          >
            Get a Quote →
          </button>
          <button
            className="burger"
            id="burger"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen ? "true" : "false"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div className="mobile-menu" id="mobileMenu">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={closeMenu}
          >
            {item.label} <small>{item.num}</small>
          </NavLink>
        ))}
        <button
          className="btn btn-marigold"
          type="button"
          onClick={() => {
            closeMenu();
            onOpenQuote();
          }}
        >
          Get a Quote
        </button>
      </div>
    </>
  );
}
