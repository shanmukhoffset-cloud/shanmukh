import { DEFAULT_REVIEWS, SHOP } from "../config/shop";

export default function Reviews() {
  const hasRealReviews = SHOP.reviews.length > 0;

  return (
    <section className="sec" id="reviews">
      <div className="wrap">
        <div className="rev-grid">
          <div className="score reveal">
            <p className="sec-tag">Reviews</p>
            <h2 className="sr-only">Customer Reviews &amp; Ratings</h2>
            <div className="big">4.9</div>
            <div className="coin-scene" aria-hidden="true">
              <div className="coin">
                <div className="coin-face coin-front">★</div>
                <div className="coin-face coin-back">S</div>
              </div>
            </div>
            <div className="stars" aria-hidden="true">
              ★★★★★
            </div>
            <p>
              24 ratings
              <br />
              13 years in business
              <br />
              Shapur Nagar, Hyderabad
            </p>
          </div>
          <div className="reveal">
            <div className="rev-list" id="revList">
              {hasRealReviews
                ? SHOP.reviews.map((r, idx) => (
                    <article className="rev" key={idx}>
                      <p className="who">
                        {[r.name, r.when].filter(Boolean).join(" · ")}
                      </p>
                      <blockquote>“{r.text}”</blockquote>
                    </article>
                  ))
                : DEFAULT_REVIEWS.map((r) => (
                    <article className="rev" key={r.title}>
                      <h3>{r.title}</h3>
                      <p>{r.desc}</p>
                    </article>
                  ))}
            </div>
            <p className="rev-note" id="revNote">
              {hasRealReviews
                ? "Customer reviews of Shanmukh Graphics & Prints."
                : "Summarised from customer reviews of Shanmukh Graphics & Prints on Justdial."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
