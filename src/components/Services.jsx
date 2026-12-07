import { useState } from "react";
import { SERVICES, SHOP } from "../config/shop";

const TABS = [
  { id: "all", label: "Everything" },
  { id: "business", label: "Business & Events" },
  { id: "branding", label: "Branding & Finishing" },
];

export default function Services({ onQuoteService }) {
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
            Nine regular jobs, priced by quantity and finish. Pick one, tell us
            how many and by when — that is all the shop needs to quote.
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
                className={`job${hidden ? " hide" : ""}`}
                data-cat={job.cat}
              >
                <span className="no">{job.no}</span>
                <div>
                  <h3>{job.title}</h3>
                  <p>{job.desc}</p>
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
