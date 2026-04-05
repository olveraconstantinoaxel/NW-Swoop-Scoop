import { siteConfig } from "../../site.config";

function Stars({ n }: { n: number }) {
  const full = Math.round(Math.min(5, Math.max(0, n)));
  return (
    <span className="review-stars" aria-label={`${full} out of 5 stars`}>
      {Array.from({ length: full }, (_, i) => (
        <span key={i} aria-hidden="true">
          ★
        </span>
      ))}
      {Array.from({ length: 5 - full }, (_, i) => (
        <span key={`e-${i}`} className="review-star-empty" aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

export default function ReviewsSection() {
  const reviews = siteConfig.reviews;
  const loop = [...reviews, ...reviews];

  return (
    <section
      className="section section-alt section-reviews"
      id="reviews"
      data-reveal="true"
    >
      <div className="wrap">
        <h2>What neighbors say</h2>
        <p className="section-intro">
          Honest feedback beats flashy claims. Here’s what folks have shared
          lately (swap in your real reviews when you collect them).
        </p>
      </div>

      <div
        className="reviews-marquee-shell"
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer reviews scrolling horizontally"
      >
        <div className="reviews-marquee">
          <div className="reviews-marquee-track">
            {loop.map((r, i) => (
              <article
                key={`${r.id}-${i}`}
                className="review-card review-card--marquee"
                aria-hidden={i >= reviews.length ? true : undefined}
              >
                <div className="review-meta">
                  <Stars n={r.rating} />
                  <span className="review-date">{r.date}</span>
                </div>
                <blockquote className="review-quote">
                  <p>{r.text}</p>
                </blockquote>
                <footer className="review-byline">
                  <span className="review-name">{r.name}</span>
                  <span className="review-loc">{r.location}, Portland</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
