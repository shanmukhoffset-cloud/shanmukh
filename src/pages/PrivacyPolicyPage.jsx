import { Link } from "react-router-dom";
import { SHOP } from "../config/shop";

export default function PrivacyPolicyPage() {
  return (
    <section className="sec policy-sec">
      <div className="wrap policy-wrap">
        <p className="sec-tag">Security &amp; Data Protection</p>
        <h1>Privacy Policy &amp; Security</h1>
        <p className="sec-lead" style={{ marginTop: "14px" }}>
          Last updated: December 2026 · Shanmukh Graphics &amp; Prints, Shapur
          Nagar, Hyderabad
        </p>

        <div className="policy-grid">
          <article className="policy-card">
            <h2>1. Information We Collect</h2>
            <p>
              When you request a quote or contact us, we only ask for the
              details needed to price and complete your print job:
            </p>
            <ul>
              <li>Service type, quantity, size, and required delivery date.</li>
              <li>Your 10-digit phone number and optional name.</li>
              <li>
                Artwork files, text, or photos you voluntarily share in person
                or over WhatsApp for printing.
              </li>
            </ul>
          </article>

          <article className="policy-card">
            <h2>2. How Your Data &amp; Artwork Are Used</h2>
            <ul>
              <li>
                <strong>Quote &amp; order fulfillment only:</strong> Your phone
                number and job details are used strictly to share pricing,
                send design proofs for approval, and notify you when your order
                is ready.
              </li>
              <li>
                <strong>No third-party selling or spam:</strong> We never sell,
                rent, or share customer phone numbers, addresses, or artwork
                files with third-party marketers.
              </li>
              <li>
                <strong>Artwork confidentiality:</strong> Customer logos,
                wedding invitations, ID card photos, and business documents are
                handled only by our in-house design and print team.
              </li>
            </ul>
          </article>

          <article className="policy-card">
            <h2>3. Website Security Measures</h2>
            <ul>
              <li>
                <strong>No server-side tracking database:</strong> Submitting
                the quote form does not store your personal data on external
                analytics databases — it prepares a direct WhatsApp message to{" "}
                <span className="mono">{SHOP.phone}</span>.
              </li>
              <li>
                <strong>Encrypted transport (HTTPS):</strong> All site pages and
                WhatsApp handoffs use encrypted HTTPS connections.
              </li>
              <li>
                <strong>Strict external link protection:</strong> All external
                links (WhatsApp and Google Maps) open with{" "}
                <code>noopener noreferrer</code> and a strict{" "}
                <code>strict-origin-when-cross-origin</code> referrer policy.
              </li>
              <li>
                <strong>Zero invasive tracking cookies:</strong> This site does
                not use third-party advertising cookies or cross-site trackers.
              </li>
            </ul>
          </article>

          <article className="policy-card">
            <h2>4. Data Retention &amp; Contact</h2>
            <p>
              Print-ready files are kept only as needed for reorders you
              request. You may ask us at any time to delete your artwork files
              or contact details from our shop records by calling{" "}
              <a href={`tel:${SHOP.phone.replace(/[^+\d]/g, "")}`}>
                {SHOP.phone}
              </a>{" "}
              or visiting {SHOP.address}.
            </p>
          </article>
        </div>

        <div className="policy-nav">
          <Link className="btn" to="/terms">
            Read Terms &amp; Print Policies →
          </Link>
          <Link className="btn btn-line" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
