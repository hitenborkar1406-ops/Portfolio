import React, { useEffect, useRef, useState } from "react";
import BorderBeam from "../../hero-showcase/components/BorderBeam";

export default function ContactFormCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "copied">("idle");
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
    setStatus("sent");
  };

  const handleCopyMessage = () => {
    const formatted = `To: hitenborkar1406@gmail.com\nFrom: ${name.trim() || "Visitor"} (${email.trim() || "no-email"})\n\n${message.trim()}`;
    navigator.clipboard?.writeText(formatted).catch(() => {});
    setStatus("copied");
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setStatus("idle"), 2200);
  };

  return (
    <div className="contact-form-shell">
      <BorderBeam color="#F5C36C" length={16} thickness={1.25} speed={7}>
        <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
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
            <label className="contact-form-field">
              <span>Name</span>
              <input
                type="text"
                placeholder="Recruiter / Collaborator"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label className="contact-form-field">
              <span>Email</span>
              <input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
          </div>

          <label className="contact-form-field">
            <span>Message</span>
            <textarea
              rows={3}
              placeholder="Role details, project idea, or collaboration..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </label>

          {error && <p className="contact-form-error">{error}</p>}

          <div className="contact-form-actions">
            <button type="submit" className="contact-form-submit">
              <span>Send Message</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              className="contact-form-copy"
              onClick={handleCopyMessage}
            >
              {status === "copied" ? "Copied to Clipboard ✓" : "Copy Draft"}
            </button>
          </div>

          {status === "sent" && (
            <p className="contact-form-status">
              Mail draft opened for <strong>hitenborkar1406@gmail.com</strong> — or click Copy Draft above.
            </p>
          )}
        </form>
      </BorderBeam>
    </div>
  );
}

