import { SHOP, VISIT_STEPS } from "../config/shop";
import QuoteForm from "./QuoteForm";
import { PhoneIcon } from "./Icons";

export default function VisitQuote({
  selectedService,
  onSelectService,
  qtyInputRef,
}) {
  const phoneHref = SHOP.phone
    ? `tel:${SHOP.phone.replace(/[^+\d]/g, "")}`
    : "#";
  const emailHref = SHOP.email ? `mailto:${SHOP.email}` : "#";

  return (
    <section className="sec visit-sec" id="visit">
      <div className="wrap visit-grid">
        <div className="reveal">
          <p className="sec-tag">Visit &amp; Order</p>
          <h2>
            Bring the job in,
            <br />
            or send the details.
          </h2>
          <div className="steps">
            {VISIT_STEPS.map((s) => (
              <div className="step" key={s.n}>
                <span className="n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="facts">
            <div>
              <b>Where</b>
              <p>{SHOP.address || "Shapur Nagar, Hyderabad"}</p>
            </div>
            {SHOP.hours ? (
              <div>
                <b>Hours</b>
                <p>{SHOP.hours}</p>
              </div>
            ) : null}
            {SHOP.phone ? (
              <div>
                <b>Call</b>
                <p>
                  <a className="inline-icon-link" href={phoneHref}>
                    <PhoneIcon size={15} /> {SHOP.phone}
                  </a>
                </p>
              </div>
            ) : null}
            {SHOP.email ? (
              <div>
                <b>Email</b>
                <p>
                  <a href={emailHref}>{SHOP.email}</a>
                </p>
              </div>
            ) : null}
            <div>
              <b>Appointments</b>
              <p>Onsite services and online appointments</p>
            </div>
            <div>
              <b>Rating</b>
              <p>★ 4.9 from 24 ratings · 13 years in business</p>
            </div>
          </div>
        </div>

        <QuoteForm
          selectedService={selectedService}
          onSelectService={onSelectService}
          qtyInputRef={qtyInputRef}
          idPrefix="q"
          id="quote"
          className="ticket reveal"
        />
      </div>
    </section>
  );
}
