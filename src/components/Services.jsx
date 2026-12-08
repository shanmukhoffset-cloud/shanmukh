import { useState } from "react";
import { SERVICES, SHOP } from "../config/shop";

const TABS = [
  { id: "all", label: "Everything" },
  { id: "business", label: "Business & Events" },
  { id: "branding", label: "Branding & Finishing" },
];

export default function Services({
  onQuoteService,
  onHoverPreview,
  onOpenLightbox,
}) {
  const [filter, setFilter] = useState("all");

  return (
    <section className="sec" id="services">
      <div className="wrap">
        <div className="services-head reveal">
          <div>
            <p className="sec-tag">Price List — Services</p>
            <h2>What we print</h2>
          </div>
          <p className="sec-lead">
            Thirteen regular jobs, priced by quantity and finish. Pick one, tell
            us how many and by when — that is all the shop needs to quote.
          </p>
        </div>

        <div className="filters" role="tablist" aria-label="Filter services">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={filter === tab.id ? "true" : "false"}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div id="joblist">
          {SERVICES.map((job) => {
            const hidden = filter !== "all" && job.cat !== filter;
            const price = SHOP.prices[job.priceKey];
            return (
              <article
                key={job.no}
                className={`job reveal${hidden ? " hide" : ""}`}
                data-cat={job.cat}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse" || !onHoverPreview || !job.img) return;
                  onHoverPreview({
                    img: job.img,
                    title: job.title,
                    subtitle: job.tell,
                    x: e.clientX,
                    y: e.clientY,
                  });
                }}
                onPointerMove={(e) => {
                  if (e.pointerType !== "mouse" || !onHoverPreview || !job.img) return;
                  onHoverPreview((prev) =>
                    prev ? { ...prev, x: e.clientX, y: e.clientY } : prev
                  );
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== "mouse" || !onHoverPreview) return;
                  onHoverPreview(null);
                }}
              >
                <span className="no">{job.no}</span>
                <div className="job-main">
                  {job.img ? (
                    <button
                      type="button"
                      className="job-thumb-btn"
                      aria-label={`View ${job.title} sample`}
                      onClick={() =>
                        onOpenLightbox?.({
                          src: job.img,
                          alt: job.title,
                          caption: job.title,
                        })
                      }
                    >
                      <img
                        className="job-thumb"
                        src={job.img}
                        alt={job.title}
                        loading="lazy"
                      />
                    </button>
                  ) : null}
                  <div>
                    <h3>{job.title}</h3>
                    <p>{job.desc}</p>
                  </div>
                </div>
                <p className="tell">
                  <b>Tell us</b>
                  {job.tell}
                </p>
                <div className="side">
                  {price ? <span className="price">from {price}</span> : null}
                  <button
                    className="quote-link"
                    type="button"
                    onClick={() => onQuoteService(job.service)}
                  >
                    Get a Quote →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
