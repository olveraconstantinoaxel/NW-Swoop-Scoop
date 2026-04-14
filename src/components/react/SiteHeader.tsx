import { useCallback, useEffect, useState } from "react";
import { siteConfig } from "../../site.config";
import PhoneChannels from "./PhoneChannels";

const SCROLL_COMPACT_PX = 32;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > SCROLL_COMPACT_PX);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header${scrolled ? " site-header--scrolled" : ""}`}
    >
      <div className="header-inner">
        <a className="logo" href="/" onClick={close}>
          <img
            className="logo-img"
            src={siteConfig.logoSrc}
            alt=""
            width={44}
            height={44}
            decoding="async"
          />
          <span className="logo-text">{siteConfig.name}</span>
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          id="nav-toggle"
          onClick={toggle}
        >
          <span className="sr-only">Menu</span>
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
        </button>
        <nav
          className={`site-nav${open ? " is-open" : ""}`}
          id="site-nav"
          aria-label="Primary"
        >
          <ul>
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={item.cta ? "nav-cta" : undefined}
                  onClick={close}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <PhoneChannels variant="header" />
      </div>
    </header>
  );
}
