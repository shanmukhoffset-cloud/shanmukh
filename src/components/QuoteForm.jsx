import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { QUOTE_SERVICE_OPTIONS, SHOP } from "../config/shop";
import { WhatsAppIcon } from "./Icons";

export default function QuoteForm({
  selectedService,
  onSelectService,
  qtyInputRef,
  idPrefix = "q",
  className = "ticket reveal",
  id,
}) {
  const [qty, setQty] = useState("");
  const [when, setWhen] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [details, setDetails] = useState("");
  const phoneInputRef = useRef(null);

  const buildMessage = () => {
    const lines = [
      "Hello Shanmukh Graphics & Prints,",
      `I would like a quote for: ${selectedService}`,
    ];
    if (qty.trim()) lines.push(`Quantity: ${qty.trim()}`);
    if (when) {
      const d = new Date(`${when}T00:00:00`);
      lines.push(
        `Needed by: ${d.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}`
      );
    }
    if (details.trim()) lines.push(`Details: ${details.trim()}`);
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (phone.trim()) lines.push(`Phone: ${phone.trim()}`);
    lines.push("Please share the price and time needed. Thank you!");
    return lines.join("\n");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      setPhoneError("Please enter a valid 10-digit phone number.");
      phoneInputRef.current?.focus();
      return;
    }
    setPhoneError("");
    const text = buildMessage();
    const waNumber = SHOP.whatsapp ? SHOP.whatsapp.replace(/\D/g, "") : "919966642608";
    window.open(
      `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form
      className={className}
      id={id}
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="ticket-inner">
        <div className="ticket-head">
          <h3>Request a Quote</h3>
          <span>Job Ticket</span>
        </div>
        <p>
          Fill this in and tap Get a Quote to send your details on WhatsApp —
          the shop can price your job right away.
        </p>
        <div className="fgrid">
          <div className="field">
            <label htmlFor={`${idPrefix}-service`}>
              What do you want printed?
            </label>
            <select
              id={`${idPrefix}-service`}
              value={selectedService}
              onChange={(e) => onSelectService(e.target.value)}
            >
              {QUOTE_SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor={`${idPrefix}-qty`}>Approximate quantity</label>
            <input
              ref={qtyInputRef}
              id={`${idPrefix}-qty`}
              type="text"
              inputMode="numeric"
              placeholder="e.g. 500 cards / 2 banners"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor={`${idPrefix}-when`}>When do you need it?</label>
            <input
              id={`${idPrefix}-when`}
              type="date"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor={`${idPrefix}-name`}>Your name (optional)</label>
            <input
              id={`${idPrefix}-name`}
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="field full">
            <label htmlFor={`${idPrefix}-phone`}>
              Phone number (10 digits) <span className="req">*</span>
            </label>
            <input
              ref={phoneInputRef}
              id={`${idPrefix}-phone`}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              pattern="[0-9]{10}"
              required
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                if (phoneError) setPhoneError("");
              }}
              aria-invalid={phoneError ? "true" : "false"}
            />
            {phoneError ? (
              <span className="field-error" role="alert">
                {phoneError}
              </span>
            ) : null}
          </div>
          <div className="field full">
            <label htmlFor={`${idPrefix}-details`}>
              Size, design or other details
            </label>
            <textarea
              id={`${idPrefix}-details`}
              placeholder="e.g. Normal card size, design ready in PDF. Or: need design help."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>
        </div>
        <div className="copy-row">
          <button type="submit" className="btn btn-marigold">
            <WhatsAppIcon size={18} /> Get a Quote
          </button>
        </div>
        <p className="form-security-note">
          Sent directly via WhatsApp · Never sold or shared. By continuing, you
          agree to our{" "}
          <Link to="/privacy-policy">Privacy &amp; Security Policy</Link> and{" "}
          <Link to="/terms">Terms</Link>.
        </p>
      </div>
    </form>
  );
}
