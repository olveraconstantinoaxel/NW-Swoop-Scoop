import { servicedZipCodes } from "../../site.config";

export default function TrustStrip() {
  return (
    <section className="section trust-strip" data-reveal="true">
      <div className="wrap trust-inner">
        <div className="trust-item">
          <strong>Local</strong>
          <span>Based in Portland {servicedZipCodes[0]}</span>
        </div>
        <div className="trust-item">
          <strong>Clear pricing</strong>
          <span>No surprise “gotchas”</span>
        </div>
        <div className="trust-item">
          <strong>Eco-minded</strong>
          <span>Responsible disposal &amp; greener supplies when we can</span>
        </div>
      </div>
    </section>
  );
}
