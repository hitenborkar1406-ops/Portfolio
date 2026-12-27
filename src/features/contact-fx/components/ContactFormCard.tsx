import React, { useEffect, useRef, useState } from "react";
import BorderBeam from "../../hero-showcase/components/BorderBeam";
import { copyToClipboard } from "../../../shared/clipboard";

export default function ContactFormCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "copied" | "copy-failed">("idle");
  const [delivery, setDelivery] = useState<"idle" | "sending" | "sent" | "uncertain">("idle");
  const sending = delivery === "sending";
  const mail = "mailto:hitenborkar1406@gmail.com?subject=" + encodeURIComponent("Portfolio inquiry from " + name.trim()) +
    "&body=" + encodeURIComponent(email.trim() + "\n\n" + message.trim());
  const [error, setError] = useState<{ field: string; message: string } | null>(null);
  const fieldProps = (field: string) => ({
    id: "contact-" + field,
    "aria-invalid": error?.field === field || undefined,
    "aria-describedby": error?.field === field ? "contact-error" : undefined,
  });
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending || delivery === "sent") return;
    const data = new FormData(e.currentTarget);
    if (data.get("_honey")) return;
    const n = name.trim();
    const em = email.trim();
    const msg = message.trim();

    const invalid = (field: string, message: string) => {
      setError({ field, message });
      const control = e.currentTarget.elements.namedItem(field);
      if (control instanceof HTMLElement) control.focus();
    };
    if (!n) return invalid("name", "Enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      return invalid("email", "Enter a valid email address.");
    }
    if (!msg) return invalid("message", "Enter a message.");
    setError(null);

    setDelivery("sending");
    data.set("name", n);
    data.set("email", em);
    data.set("message", msg);
    data.set("_subject", "New portfolio inquiry");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("https://formsubmit.co/ajax/hitenborkar1406@gmail.com", {
        method: "POST", headers: { Accept: "application/json" }, body: data, signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true" || /activat|captcha|error/i.test(result.message)) {
        throw new Error("Delivery not confirmed");
      }
      setDelivery("sent");
    } catch {
      setDelivery("uncertain");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const handleCopyMessage = async () => {
    const formatted = `To: hitenborkar1406@gmail.com\nFrom: ${name.trim() || "Visitor"} (${email.trim() || "no-email"})\n\n${message.trim()}`;
    const ok = await copyToClipboard(formatted);
    setStatus(ok ? "copied" : "copy-failed");
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setStatus("idle"), 2400);
  };

  return (
    <div className="contact-form-shell">
      <BorderBeam color="#F5C36C" length={16} thickness={1.25} speed={7}>
        <form className="contact-form-card" onSubmit={handleSubmit} noValidate
          onChange={() => setDelivery("idle")} aria-busy={sending}>
          <input name="_honey" type="text" tabIndex={-1} autoComplete="off" hidden />
          <div className="contact-form-card__head">
            <div>
              <span className="contact-form-card__eyebrow">DIRECT MESSAGE</span>
              <h3 className="contact-form-card__title">Send a quick note</h3>
            </div>
            <span className="contact-form-card__badge">
              <span className="contact-form-card__dot" aria-hidden="true" />
              <span>Replies &lt; 24h</span>
            </span>
          </div>

          <div className="contact-form-row">
            <label className="contact-form-field" htmlFor="contact-name">
              <span>Name</span>
              <input
                type="text" name="name" {...fieldProps("name")} maxLength={100} autoComplete="name" readOnly={sending}
                placeholder="Recruiter / Collaborator"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error?.field === "name") setError(null);
                }}
                required
              />
            </label>
            <label className="contact-form-field" htmlFor="contact-email">
              <span>Email</span>
              <input
                type="email" name="email" {...fieldProps("email")} maxLength={254} autoComplete="email" readOnly={sending}
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error?.field === "email") setError(null);
                }}
                required
              />
            </label>
          </div>

          <label className="contact-form-field" htmlFor="contact-message">
            <span>Message</span>
            <textarea
              rows={3} name="message" {...fieldProps("message")} maxLength={4000} readOnly={sending}
              placeholder="Role details, project idea, or collaboration..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error?.field === "message") setError(null);
              }}
              required
            />
          </label>

          <p className="contact-policy">
            <a href="https://formsubmit.co/documentation" target="_blank" rel="noopener">FormSubmit</a> processes
            your name, email and message and keeps submissions for 30 days. Or <a href={mail}>use your email app</a>.
          </p>
          {error && <p className="contact-form-error" role="alert" id="contact-error">{error.message}</p>}

          <div className="contact-form-actions">
            <button type="submit" className="contact-form-submit" disabled={sending || delivery === "sent"}>
              <span>{sending ? "Sending…" : delivery === "sent" ? "Submitted" : "Send Message"}</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              className="contact-form-copy"
              onClick={handleCopyMessage}
            >
              {status === "copied"
                ? "Copied to Clipboard ✓"
                : status === "copy-failed"
                  ? "Copy Unavailable"
                  : "Copy Draft"}
            </button>
          </div>

          {delivery === "sent" && (
            <p className="contact-form-status" role="status">Thank you. FormSubmit accepted your message.</p>
          )}
          {delivery === "uncertain" && (
            <p className="contact-form-error" role="alert">
              I couldn’t confirm delivery. Your draft is still here. Copy it or <a href={mail}>open it in your email app</a>.
            </p>
          )}
          {status === "copy-failed" && (
            <p className="contact-form-error" role="status">
              Clipboard access blocked by browser — email directly at <strong>hitenborkar1406@gmail.com</strong>.
            </p>
          )}
        </form>
      </BorderBeam>
    </div>
  );
}

