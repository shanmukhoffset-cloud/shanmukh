import { SHOP } from "../config/shop";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function FloatingContact() {
  const phoneHref = SHOP.phone
    ? `tel:${SHOP.phone.replace(/[^+\d]/g, "")}`
    : null;
  const waHref = SHOP.whatsapp
    ? `https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
        "Hello Shanmukh Graphics & Prints, I would like a quote."
      )}`
    : null;

  return (
    <div className="float-left-dock" aria-label="Quick contact">
      {waHref ? (
        <a
          className="dock-btn dock-wa"
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp: 9966642608"
        >
          <WhatsAppIcon size={26} />
        </a>
      ) : null}

      {phoneHref ? (
        <a
          className="dock-btn dock-call"
          href={phoneHref}
          aria-label="Call +91 99666 42608"
          title="Call: +91 99666 42608"
        >
          <PhoneIcon size={23} />
        </a>
      ) : null}
    </div>
  );
}
