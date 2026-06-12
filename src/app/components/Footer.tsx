import { Mail, Github, Linkedin, Heart } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: <Mail size={18} />, href: "mailto:mrizkiakbar@student.ub.ac.id", label: "Email" },
  { icon: <Github size={18} />, href: "#", label: "GitHub" },
  { icon: <Linkedin size={18} />, href: "#", label: "LinkedIn" },
];

export function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      style={{
        background: "#0F172A",
        color: "#ffffff",
        padding: "60px 32px 32px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 48,
            paddingBottom: 48,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: "-0.5px",
                marginBottom: 16,
              }}
            >
              <span style={{ color: "#2563EB" }}>U</span>maru
              <span style={{ color: "#F59E0B", marginLeft: 2 }}>.</span>
            </div>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.8,
                maxWidth: 260,
                margin: 0,
              }}
            >
              UI/UX Designer & Web Developer crafting meaningful digital experiences with care and precision.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <div
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: "rgba(255,255,255,0.6)",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: 20,
              }}
            >
              Quick Links
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 14,
                    color: "rgba(255,255,255,0.55)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    width: "fit-content",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: "rgba(255,255,255,0.6)",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: 20,
              }}
            >
              Connect
            </div>
            <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.6)",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#2563EB";
                    e.currentTarget.style.borderColor = "#2563EB";
                    e.currentTarget.style.color = "#ffffff";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <div
              style={{
                background: "rgba(37,99,235,0.15)",
                border: "1px solid rgba(37,99,235,0.25)",
                borderRadius: 12,
                padding: "12px 16px",
              }}
            >
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 2 }}>Email</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#93C5FD" }}>mrizkiakbar@student.ub.ac.id</div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            paddingTop: 28,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 13,
              color: "rgba(255,255,255,0.35)",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            © {new Date().getFullYear()} Rizki. Made with{" "}
            <Heart size={13} color="#F59E0B" fill="#F59E0B" style={{ display: "inline" }} />
            {" "}All rights reserved.
          </div>
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 13,
              color: "rgba(255,255,255,0.35)",
            }}
          >
            Designed & Built by Rizki
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
