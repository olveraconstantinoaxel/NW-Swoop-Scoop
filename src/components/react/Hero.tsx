import { siteConfig } from "../../site.config";

export default function Hero() {
  return (
    <section className="hero hero--video">
      <div className="hero-media" aria-hidden="true">
        <div className="hero-bg" />
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster={siteConfig.heroVideoPoster}
        >
          <source src={siteConfig.heroVideoSrc} type="video/mp4" />
        </video>
        <div className="hero-veil" />
      </div>
      <div className="wrap hero-content hero-content--video hero-content--enter">
        <p className="eyebrow hero-eyebrow">
          Portland-owned · Pet people, not a call center
        </p>
        <h1 className="hero-title">
          Yard cleanup that feels <em>human</em>—and kinder to the planet.
        </h1>
        <p className="lead hero-lead">
          We scoop, bag, and remove dog waste so you get your weekends back. No
          guilt trips, no hard sell—just a reliable neighbor who shows up when we
          say we will.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={`tel:${siteConfig.phoneTel}`}>
            Call {siteConfig.phoneDisplay}
          </a>
          <a className="btn btn-ghost btn-ghost--on-dark" href="#contact">
            Request a quick quote
          </a>
        </div>
        <ul className="hero-trust hero-trust--video">
          <li>
            Satisfaction treated seriously—tell us if something’s off; we’ll
            make it right.
          </li>
          <li>Gates checked before we leave—your pups stay safe.</li>
        </ul>
      </div>
    </section>
  );
}
