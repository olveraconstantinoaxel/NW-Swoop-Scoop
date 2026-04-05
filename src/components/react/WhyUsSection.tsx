import { siteConfig } from "../../site.config";

export default function WhyUsSection() {
  return (
    <section className="section section-alt" id="why-us" data-reveal="true">
      <div className="wrap split">
        <div>
          <h2>Why neighbors choose us</h2>
          <p className="section-intro">
            We borrowed what works from the best outfits—clear communication,
            respect for your property—and left behind the pressure tactics.
          </p>
          <ul className="checklist">
            <li>
              <strong>Text when we’re on the way</strong> (on request)—so you’re
              not guessing.
            </li>
            <li>
              <strong>Flexible schedules</strong>—weekly, biweekly, or custom—life
              changes; we adapt.
            </li>
            <li>
              <strong>No long-winded contracts</strong>—we earn your business
              visit by visit.
            </li>
            <li>
              <strong>Friendly technicians</strong> who love dogs and treat your
              yard like it’s their own.
            </li>
          </ul>
        </div>
        <aside className="aside-panel" aria-label="Our promise">
          <blockquote>
            <p>
              “We’re not here to squeeze every dollar—we’re here to keep Portland
              yards healthy and families happy.”
            </p>
            <footer>— {siteConfig.name}</footer>
          </blockquote>
        </aside>
      </div>
    </section>
  );
}
