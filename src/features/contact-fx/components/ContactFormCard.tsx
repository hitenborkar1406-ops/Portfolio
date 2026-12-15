import React, { useEffect, useRef, useState } from "react";
import BorderBeam from "../../hero-showcase/components/BorderBeam";
import { copyToClipboard } from "../../../shared/clipboard";

export default function ContactFormCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "draft" | "copied" | "copy-failed">("idle");
  const [error, setError] = useState("");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    const msg = message.trim();

    if (!n || !em || !msg) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");

    const subject = encodeURIComponent(`Portfolio Inquiry from ${n}`);
    const body = encodeURIComponent(`Name: ${n}\nEmail: ${em}\n\n${msg}`);
    window.location.href = `mailto:hitenborkar1406@gmail.com?subject=${subject}&body=${body}`;
    setStatus("draft");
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
        <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
          <div className="contact-form-card__head">
            <div>
              <span className="contact-form-card__eyebrow">EMAIL DRAFT</span>
              <h3 className="contact-form-card__title">Write a message</h3>
            </div>
          </div>

          <div className="contact-form-row">
            <label className="contact-form-field">
              <span>Name</span>
              <input
                type="text" name="name" autoComplete="name"
                placeholder="Recruiter / Collaborator"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                required
              />
            </label>
            <label className="contact-form-field">
              <span>Email</span>
              <input
                type="email" name="email" autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                required
              />
            </label>
          </div>

          <label className="contact-form-field">
            <span>Message</span>
            <textarea
              rows={4} name="message"
              placeholder="Role details, project idea, or collaboration..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError("");
              }}
              required
            />
          </label>

          {error && <p role="alert" className="contact-form-error">{error}</p>}

          <div className="contact-form-actions">
            <button type="submit" className="contact-form-submit">
              <span>Open email app</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              className="contact-form-copy" aria-live="polite"
              onClick={handleCopyMessage}
            >
              {status === "copied"
                ? "Copied to Clipboard ✓"
                : status === "copy-failed"
                  ? "Copy Unavailable"
                  : "Copy Draft"}
            </button>
          </div>

          {status === "draft" && (
            <p role="status" className="contact-form-status">
              Send the draft in your email app. If it didn’t open, copy the draft and email <strong>hitenborkar1406@gmail.com</strong>.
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

