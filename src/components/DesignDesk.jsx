import { COUNTER_ITEMS, FINISHING_ITEMS } from "../config/shop";

export default function DesignDesk({ onOpenLightbox }) {
  return (
    <section className="sec desk" id="desk">
      <div className="wrap">
        <div className="desk-grid">
          <figure className="reveal">
            <img
              src="/assets/design.jpg"
              alt="Graphic designer preparing print artwork with colour swatches"
              loading="lazy"
            />
            <figcaption>
              The design desk — artwork checked before press
            </figcaption>
          </figure>
          <div className="reveal">
            <p className="sec-tag">Design &amp; Finishing</p>
            <h2>No design? Bring the idea.</h2>
            <p className="sec-lead" style={{ marginTop: "16px" }}>
              A photo on your phone, an old card, or just the words — the
              designer turns it into print-ready artwork and checks format and
              quantity with you first.
            </p>
            <div className="finish-list">
              {FINISHING_ITEMS.map((item) => (
                <div key={item.title}>
                  <b>{item.title}</b>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="counter reveal">
          <div className="counter-head">
            <h3>From the counter</h3>
            <p>Examples of print types · Tap to view</p>
          </div>
          <div className="counter-grid">
            {COUNTER_ITEMS.map((item) => (
              <button
                key={item.title}
                className="counter-item"
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: item.img,
                    alt: item.alt,
                    caption: item.caption,
                  })
                }
              >
                <img src={item.img} alt={item.alt} loading="lazy" />
                <span className="cap">
                  <small>{item.tag}</small>
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
