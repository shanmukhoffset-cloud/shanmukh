import { Link } from "react-router-dom";
import { SHOP } from "../config/shop";

export default function TermsPage() {
  return (
    <section className="sec policy-sec">
      <div className="wrap policy-wrap">
        <p className="sec-tag">Shop Policies &amp; Terms</p>
        <h1>Terms, Conditions &amp; Print Policies</h1>
        <p className="sec-lead" style={{ marginTop: "14px" }}>
          Clear, fair terms for every print job at Shanmukh Graphics &amp;
          Prints, Shapur Nagar, Hyderabad.
        </p>

        <div className="policy-grid">
          <article className="policy-card">
            <h2>1. Quotations &amp; Pricing</h2>
            <ul>
              <li>
                Quotes depend on quantity, paper/material GSM, print method
                (Digital, Offset, Screen, or Flex/Vinyl), and finishing
                (lamination, die-cut, binding, framing).
              </li>
              <li>
                Quoted prices are confirmed with you before production begins.
              </li>
            </ul>
          </article>

          <article className="policy-card">
            <h2>2. Design Proofing &amp; Customer Approval</h2>
            <ul>
              <li>
                For visiting cards, wedding invitations, bill books, ID cards,
                stamps, and flex banners, we share a digital or physical proof
                before printing.
              </li>
              <li>
                <strong>Please check every spelling, phone number, date,
                venue, and size carefully.</strong> Once approved for press,
                Shanmukh Graphics &amp; Prints is not responsible for typos in
                customer-approved proofs.
              </li>
            </ul>
          </article>

          <article className="policy-card">
            <h2>3. Colour &amp; Print Tolerance</h2>
            <ul>
              <li>
                Screens display colours in RGB, whereas presses print in CMYK.
                Minor tonal variations between phone/monitor screens and final
                printed stock are normal in commercial printing.
              </li>
            </ul>
          </article>

          <article className="policy-card">
            <h2>4. Turnaround, Pickup &amp; Cancellations</h2>
            <ul>
              <li>
                Estimated completion dates are shared when the order is
                confirmed. Rush/same-day jobs depend on press availability.
              </li>
              <li>
                Customised print orders cannot be cancelled or refunded once
                plates are made or printing has started.
              </li>
              <li>
                If a printing defect or shop error occurs on our part, we will
                reprint the affected order promptly at no extra charge.
              </li>
            </ul>
          </article>

          <article className="policy-card">
            <h2>5. Artwork Ownership &amp; Lawful Content</h2>
            <ul>
              <li>
                Customers confirm they hold rights/permission for any logos,
                photos, or text provided for printing (including ID cards,
                stamps, and brand materials).
              </li>
              <li>
                Official seals, ID cards, or government/institutional stamps may
                require valid authorization or ID verification at the counter.
              </li>
            </ul>
          </article>

          <article className="policy-card">
            <h2>6. Shop Contact</h2>
            <p>
              Questions about an order or policy? Call{" "}
              <a href={`tel:${SHOP.phone.replace(/[^+\d]/g, "")}`}>
                {SHOP.phone}
              </a>{" "}
              or visit us at {SHOP.address}.
            </p>
          </article>
        </div>

        <div className="policy-nav">
          <Link className="btn" to="/privacy-policy">
            Read Privacy &amp; Security →
          </Link>
          <Link className="btn btn-line" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
