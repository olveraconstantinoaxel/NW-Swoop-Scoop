import { useMemo, useState, type FormEvent } from "react";
import { servicedZipCodes, siteConfig } from "../../site.config";

const SERVICED = new Set<string>(servicedZipCodes);

function normalizeZip(input: string): string | null {
  const d = input.replace(/\D/g, "");
  if (d.length !== 5) return null;
  return d;
}

/** Portland, Oregon metro — USPS 972xx assignment for this area */
function isPortland972(zip: string): boolean {
  return /^972\d{2}$/.test(zip);
}

type Result =
  | "idle"
  | "invalid"
  | "not-portland"
  | "yes"
  | "expanding";

function check(zipRaw: string): Result {
  const z = normalizeZip(zipRaw);
  if (!z) return "invalid";
  if (!isPortland972(z)) return "not-portland";
  if (SERVICED.has(z)) return "yes";
  return "expanding";
}

export default function ZipChecker() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Result>("idle");

  const hint = useMemo(() => {
    switch (result) {
      case "invalid":
        return "Enter a 5-digit ZIP code.";
      case "not-portland":
        return "Right now we focus on Portland, Oregon metro addresses in the 972 ZIP range.";
      case "yes":
        return "Great news — you’re in our active service area.";
      case "expanding":
        return "We’re not in your neighborhood yet, but we’re growing.";
      default:
        return null;
    }
  }, [result]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setResult(check(value));
  }

  return (
    <div className="zip-checker">
      <form className="zip-form" onSubmit={onSubmit} noValidate>
        <label className="zip-label" htmlFor="zip-input">
          Enter your ZIP code
        </label>
        <div className="zip-row">
          <input
            id="zip-input"
            className="zip-input"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={10}
            placeholder="e.g. 97214"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setResult("idle");
            }}
            aria-describedby="zip-hint"
          />
          <button type="submit" className="btn btn-primary zip-btn">
            Check
          </button>
        </div>
      </form>

      {hint ? (
        <p
          id="zip-hint"
          className={`zip-hint zip-hint--${result}`}
          role="status"
        >
          {hint}
        </p>
      ) : (
        <p id="zip-hint" className="zip-hint zip-hint--muted">
          We serve Portland-area 972xx ZIPs. Check yours to see if we’re already
          on your route.
        </p>
      )}

      {result === "yes" && (
        <div className="zip-success card-elevated">
          <p className="zip-success-title">You’re on the map.</p>
          <p className="zip-success-text">
            Tap below to call or scroll to the contact form — we’ll line up your
            first scoop.
          </p>
          <div className="zip-success-actions">
            <a className="btn btn-primary" href={`tel:${siteConfig.phoneTel}`}>
              Call {siteConfig.phoneDisplay}
            </a>
            <a className="btn btn-ghost" href="#contact-form">
              Write us a message
            </a>
          </div>
        </div>
      )}

      {result === "expanding" && (
        <div className="zip-wait card-elevated">
          <p>
            Thanks for checking in. We’re a small crew and we’re expanding
            carefully — drop your info in the{" "}
            <a href="#contact-form">contact form</a> and we’ll reach out when
            we’re in your zone.
          </p>
        </div>
      )}

      {result === "not-portland" && (
        <p className="zip-note">
          If you’re nearby but outside 972xx, feel free to{" "}
          <a href={`tel:${siteConfig.phoneTel}`}>call</a> — we’ll be honest about
          timing.
        </p>
      )}
    </div>
  );
}
