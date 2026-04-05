import { siteConfig } from "../../site.config";
import PhoneChannels from "./PhoneChannels";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" data-reveal="true">
      <div className="wrap footer-grid">
        <div className="footer-brand-block">
          <img
            className="footer-logo"
            src={siteConfig.logoSrc}
            alt=""
            width={40}
            height={40}
            decoding="async"
          />
          <div>
            <p className="footer-brand">{siteConfig.name}</p>
            <p className="footer-tag">{siteConfig.tagline}</p>
          </div>
        </div>
        <div>
          <p className="footer-phone-row">
            <PhoneChannels variant="footer" />
          </p>
          <p>{siteConfig.addressLine}</p>
        </div>
        <div>
          <p className="footer-copy">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
