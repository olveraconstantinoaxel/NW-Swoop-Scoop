import { useState, type FormEvent } from "react";
import { siteConfig } from "../../site.config";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [zip, setZip] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorDetail, setErrorDetail] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorDetail("");

    const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.contactEmail)}`;

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Website contact — ${siteConfig.name}`,
          name,
          email,
          phone: phone || "—",
          zip: zip || "—",
          message,
          _honey: "",
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: string;
        error?: string;
      };

      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setPhone("");
        setZip("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorDetail(
          typeof data.error === "string"
            ? data.error
            : "Could not send. Try again or call us.",
        );
      }
    } catch {
      setStatus("error");
      setErrorDetail("Network error. Check your connection and try again.");
    }
  }

  return (
    <div className="contact-form-wrap" id="contact-form">
      <h3 className="contact-form-title">Send a message</h3>
      <p className="contact-form-intro">
        We’ll reply by email as soon as we can.
      </p>

      {status === "success" && (
        <p className="form-banner form-banner--ok" role="status">
          Thanks — your message was sent.
        </p>
      )}

      {status === "error" && errorDetail && (
        <p className="form-banner form-banner--err" role="alert">
          {errorDetail}
        </p>
      )}

      <form className="contact-form" onSubmit={onSubmit}>
        <input
          type="text"
          name="_honey"
          className="honeypot"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="form-row">
          <label htmlFor="cf-name">Name</label>
          <input
            id="cf-name"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label htmlFor="cf-email">Email</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-row form-row--half">
          <div>
            <label htmlFor="cf-phone">Phone (optional)</label>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="cf-zip">ZIP</label>
            <input
              id="cf-zip"
              name="zip"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={10}
              placeholder="972xx"
              value={zip}
              onChange={(e) => setZip(e.target.value)}
            />
          </div>
        </div>
        <div className="form-row">
          <label htmlFor="cf-msg">How can we help?</label>
          <textarea
            id="cf-msg"
            name="message"
            required
            rows={5}
            placeholder="Number of dogs, yard size, preferred days…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary form-submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </form>
    </div>
  );
}
