import { useState } from "react";
import { Mail, Github, Linkedin, Send, MapPin, Clock } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }, 1500);
  };

  const inputStyle = {
    fontFamily: "Inter, sans-serif",
    fontSize: 15,
    color: "#0F172A",
    background: "#F8FAFC",
    border: "1px solid rgba(0,0,0,0.08)",
    borderRadius: 12,
    padding: "14px 18px",
    width: "100%",
    outline: "none",
    transition: "all 0.2s",
    boxSizing: "border-box" as const,
  };

  const socialLinks = [
    { icon: <Mail size={20} />, label: "Email", value: "mrizkiakbar@student.ub.ac.id", href: "mailto:mrizkiakbar@student.ub.ac.id", color: "#EA4335" },
    { icon: <Github size={20} />, label: "GitHub", value: "github.com/mrizkiakbar-kez", href: "#", color: "#24292E" },
    { icon: <Linkedin size={20} />, label: "LinkedIn", value: "linkedin.com/in/mokhammad-rizki-akbar", href: "#", color: "#0A66C2" },
  ];

  return (
    <section
      id="contact"
      style={{
        padding: "120px 32px",
        background: "#F8FAFC",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 13,
              fontWeight: 600,
              color: "#2563EB",
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            Get In Touch
          </span>
          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 700,
              color: "#0F172A",
              marginTop: 12,
              lineHeight: 1.2,
            }}
          >
            Let's Work <span style={{ color: "#2563EB" }}>Together</span>
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              color: "#64748B",
              marginTop: 16,
              maxWidth: 480,
              marginLeft: "auto",
              marginRight: "auto",
              lineHeight: 1.7,
            }}
          >
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.6fr",
            gap: 48,
          }}
          className="contact-grid"
        >
          {/* Info sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Availability card */}
            <div
              style={{
                background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                borderRadius: 24,
                padding: 32,
                color: "#ffffff",
              }}
            >
              <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
                Open to Opportunities
              </div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, lineHeight: 1.7, opacity: 0.85, margin: 0 }}>
                Currently looking for internships, freelance projects, and collaborative opportunities in UI/UX design and web development.
              </p>
              <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E", display: "inline-block" }} />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, opacity: 0.9 }}>Available for new projects</span>
              </div>
            </div>

            {/* Info items */}
            <div
              style={{
                background: "#ffffff",
                borderRadius: 24,
                padding: 28,
                border: "1px solid rgba(0,0,0,0.06)",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(37,99,235,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MapPin size={18} color="#2563EB" />
                </div>
                <div>
                  <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 13, fontWeight: 600, color: "#0F172A" }}>Location</div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#64748B" }}>Malang, Indonesia</div>
                </div>
              </div>
              <div style={{ height: 1, background: "rgba(0,0,0,0.05)" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(245,158,11,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Clock size={18} color="#F59E0B" />
                </div>
                <div>
                  <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 13, fontWeight: 600, color: "#0F172A" }}>Response Time</div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#64748B" }}>Within 24 hours</div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.06)",
                    borderRadius: 16,
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    textDecoration: "none",
                    transition: "all 0.2s",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateX(4px)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateX(0)";
                    e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.03)";
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: `${s.color}12`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: s.color,
                    }}
                  >
                    {s.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 13, fontWeight: 600, color: "#0F172A" }}>{s.label}</div>
                    <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94A3B8" }}>{s.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: 24,
              padding: 40,
              border: "1px solid rgba(0,0,0,0.06)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.04)",
            }}
          >
            {sent ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  gap: 16,
                  padding: "60px 0",
                }}
              >
                <div style={{ fontSize: 64 }}>🎉</div>
                <h3 style={{ fontFamily: "Poppins, sans-serif", fontSize: 22, fontWeight: 700, color: "#0F172A", margin: 0 }}>
                  Message Sent!
                </h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#64748B", textAlign: "center", margin: 0 }}>
                  Thank you for reaching out. I'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <h3 style={{ fontFamily: "Poppins, sans-serif", fontSize: 22, fontWeight: 700, color: "#0F172A", margin: "0 0 4px 0" }}>
                    Send a Message
                  </h3>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#94A3B8", margin: 0 }}>
                    Fill out the form below and I'll respond shortly.
                  </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: "#374151" }}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      style={inputStyle}
                      onFocus={(e) => {
                        e.target.style.border = "1px solid #2563EB";
                        e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)";
                        e.target.style.background = "#ffffff";
                      }}
                      onBlur={(e) => {
                        e.target.style.border = "1px solid rgba(0,0,0,0.08)";
                        e.target.style.boxShadow = "none";
                        e.target.style.background = "#F8FAFC";
                      }}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: "#374151" }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      style={inputStyle}
                      onFocus={(e) => {
                        e.target.style.border = "1px solid #2563EB";
                        e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)";
                        e.target.style.background = "#ffffff";
                      }}
                      onBlur={(e) => {
                        e.target.style.border = "1px solid rgba(0,0,0,0.08)";
                        e.target.style.boxShadow = "none";
                        e.target.style.background = "#F8FAFC";
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: "#374151" }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Project collaboration, internship opportunity..."
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.border = "1px solid #2563EB";
                      e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)";
                      e.target.style.background = "#ffffff";
                    }}
                    onBlur={(e) => {
                      e.target.style.border = "1px solid rgba(0,0,0,0.08)";
                      e.target.style.boxShadow = "none";
                      e.target.style.background = "#F8FAFC";
                    }}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: "#374151" }}>
                    Message
                  </label>
                  <textarea
                    placeholder="Tell me about your project or just say hello..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    rows={5}
                    style={{ ...inputStyle, resize: "vertical", minHeight: 120 }}
                    onFocus={(e) => {
                      e.target.style.border = "1px solid #2563EB";
                      e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)";
                      e.target.style.background = "#ffffff";
                    }}
                    onBlur={(e) => {
                      e.target.style.border = "1px solid rgba(0,0,0,0.08)";
                      e.target.style.boxShadow = "none";
                      e.target.style.background = "#F8FAFC";
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#ffffff",
                    background: sending ? "#94A3B8" : "#2563EB",
                    border: "none",
                    padding: "16px 32px",
                    borderRadius: 12,
                    cursor: sending ? "not-allowed" : "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    boxShadow: sending ? "none" : "0 6px 20px rgba(37,99,235,0.35)",
                  }}
                  onMouseEnter={(e) => {
                    if (!sending) {
                      e.currentTarget.style.background = "#1D4ED8";
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 10px 28px rgba(37,99,235,0.45)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!sending) {
                      e.currentTarget.style.background = "#2563EB";
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 6px 20px rgba(37,99,235,0.35)";
                    }
                  }}
                >
                  {sending ? (
                    <>Sending...</>
                  ) : (
                    <>
                      <Send size={16} /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
