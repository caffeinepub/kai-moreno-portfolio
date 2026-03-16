import { useState } from "react";

const subjects = [
  "Brand Identity",
  "Logo Design",
  "Poster",
  "Social Media",
  "Album Art",
  "Packaging",
  "Other",
];

interface ContactProps {
  onSubmit: (
    name: string,
    email: string,
    subject: string,
    message: string,
  ) => Promise<void>;
}

export default function ContactSection({ onSubmit }: ContactProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await onSubmit(form.name, form.email, form.subject, form.message);
      setSuccess(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "var(--km-text)",
  };

  const handleFocus = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    e.target.style.borderColor = "oklch(75% 0.18 60 / 0.5)";
  };
  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    e.target.style.borderColor = "rgba(255,255,255,0.08)";
  };

  return (
    <section
      id="contact"
      data-ocid="contact.section"
      className="py-32 px-6"
      style={{ background: "var(--km-bg-3)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p
            className="reveal font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--km-violet)" }}
          >
            Get in Touch
          </p>
          <h2 className="km-section-title reveal reveal-delay-1">
            Let&rsquo;s Create
            <span style={{ color: "var(--km-amber)" }}> Together</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="reveal reveal-delay-1">
            <p
              className="font-body text-lg mb-8"
              style={{ color: "rgba(240,237,232,0.7)", lineHeight: 1.8 }}
            >
              Whether you have a new project in mind, want to collaborate, or
              just want to talk about design &mdash; I&rsquo;d love to hear from
              you.
            </p>

            <div className="space-y-4 mb-10">
              <a
                href="mailto:hello@gopalkrishna.design"
                className="flex items-center gap-3 font-body text-sm"
                style={{ color: "var(--km-text-muted)" }}
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  &#x2709;
                </span>
                hello@gopalkrishna.design
              </a>
            </div>

            <div>
              <p
                className="font-body text-xs tracking-[0.3em] uppercase mb-4"
                style={{ color: "var(--km-text-muted)" }}
              >
                Find Me Online
              </p>
              <div className="flex gap-3 flex-wrap">
                {[
                  { label: "Instagram", href: "#" },
                  { label: "Behance", href: "#" },
                  { label: "LinkedIn", href: "#" },
                  { label: "Dribbble", href: "#" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    data-ocid={`contact.${social.label.toLowerCase()}.link`}
                    className="font-body text-xs px-3 py-2 rounded transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "rgba(240,237,232,0.6)",
                    }}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal reveal-delay-2">
            {success ? (
              <div
                data-ocid="contact.success_state"
                className="glass-card p-10 text-center"
              >
                <div
                  className="text-4xl mb-4"
                  style={{ color: "var(--km-amber)" }}
                >
                  &#x2713;
                </div>
                <h3
                  className="font-display font-bold text-xl mb-2"
                  style={{ color: "var(--km-text)" }}
                >
                  Message Sent!
                </h3>
                <p
                  className="font-body text-sm"
                  style={{ color: "var(--km-text-muted)" }}
                >
                  I&rsquo;ll get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  className="mt-6 font-body text-sm"
                  style={{ color: "var(--km-amber)" }}
                  onClick={() => setSuccess(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-body text-xs tracking-[0.15em] uppercase block mb-2"
                      style={{ color: "var(--km-text-muted)" }}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      data-ocid="contact.name_input"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="w-full font-body text-sm px-4 py-3 rounded-lg outline-none transition-all duration-200"
                      style={inputStyle}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-body text-xs tracking-[0.15em] uppercase block mb-2"
                      style={{ color: "var(--km-text-muted)" }}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      data-ocid="contact.email_input"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="your@email.com"
                      className="w-full font-body text-sm px-4 py-3 rounded-lg outline-none transition-all duration-200"
                      style={inputStyle}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="font-body text-xs tracking-[0.15em] uppercase block mb-2"
                    style={{ color: "var(--km-text-muted)" }}
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-subject"
                    data-ocid="contact.subject_select"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    className="w-full font-body text-sm px-4 py-3 rounded-lg outline-none transition-all duration-200 appearance-none cursor-pointer"
                    style={{
                      ...inputStyle,
                      color: form.subject
                        ? "var(--km-text)"
                        : "var(--km-text-muted)",
                    }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  >
                    <option value="" disabled style={{ background: "#111115" }}>
                      Select project type
                    </option>
                    {subjects.map((s) => (
                      <option
                        key={s}
                        value={s}
                        style={{ background: "#111115" }}
                      >
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-body text-xs tracking-[0.15em] uppercase block mb-2"
                    style={{ color: "var(--km-text-muted)" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    data-ocid="contact.message_textarea"
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell me about your project..."
                    rows={5}
                    className="w-full font-body text-sm px-4 py-3 rounded-lg outline-none transition-all duration-200 resize-none"
                    style={inputStyle}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>

                {error && (
                  <p
                    data-ocid="contact.error_state"
                    className="font-body text-sm"
                    style={{ color: "oklch(65% 0.2 25)" }}
                  >
                    {error}
                  </p>
                )}

                <button
                  data-ocid="contact.submit_button"
                  type="submit"
                  disabled={submitting}
                  className="km-btn-primary w-full justify-center"
                  style={{
                    opacity: submitting ? 0.7 : 1,
                    cursor: submitting ? "not-allowed" : "pointer",
                  }}
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <svg
                        aria-hidden="true"
                        className="animate-spin w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeDasharray="60"
                          strokeDashoffset="20"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Message \u2192"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
