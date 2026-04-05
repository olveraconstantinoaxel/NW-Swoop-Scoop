import { siteConfig } from "../../site.config";

export default function Gallery() {
  return (
    <section className="section" id="gallery" data-reveal="true">
      <div className="wrap">
        <h2>Out in the neighborhood</h2>
        <p className="section-intro">
          Real yards, real dogs — we’re not hiding behind stock photos. Swap
          these placeholders for your own snapshots when you’re ready.
        </p>
        <ul className="gallery-grid">
          {siteConfig.gallery.map((item) => (
            <li key={item.src} className="gallery-item">
              <figure className="gallery-figure">
                <img
                  className="gallery-img"
                  src={item.src}
                  alt={item.alt}
                  width={900}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer-when-downgrade"
                  sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
                <figcaption className="gallery-caption">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
