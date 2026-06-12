import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setActive(href.replace("#", ""));
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(248,250,252,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 32px",
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNav("#home"); }}
          style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: 22,
            fontWeight: 700,
            color: "#0F172A",
            textDecoration: "none",
            letterSpacing: "-0.5px",
          }}
        >
          <span style={{ color: "#2563EB" }}>U</span>maru
          <span style={{ color: "#F59E0B", marginLeft: 2 }}>.</span>
        </a>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="hidden md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: active === link.href.replace("#", "") ? "#2563EB" : "#475569",
                textDecoration: "none",
                transition: "color 0.2s",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                if (active !== link.href.replace("#", "")) {
                  (e.target as HTMLElement).style.color = "#0F172A";
                }
              }}
              onMouseLeave={(e) => {
                if (active !== link.href.replace("#", "")) {
                  (e.target as HTMLElement).style.color = "#475569";
                }
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNav("#contact"); }}
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: "#ffffff",
              textDecoration: "none",
              background: "#2563EB",
              padding: "10px 24px",
              borderRadius: 10,
              transition: "all 0.2s",
              boxShadow: "0 4px 14px rgba(37,99,235,0.3)",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.background = "#1D4ED8";
              (e.target as HTMLElement).style.boxShadow = "0 6px 20px rgba(37,99,235,0.4)";
              (e.target as HTMLElement).style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.background = "#2563EB";
              (e.target as HTMLElement).style.boxShadow = "0 4px 14px rgba(37,99,235,0.3)";
              (e.target as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#0F172A",
            padding: 4,
          }}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "#ffffff",
            borderTop: "1px solid rgba(0,0,0,0.06)",
            padding: "16px 32px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 15,
                fontWeight: 500,
                color: active === link.href.replace("#", "") ? "#2563EB" : "#475569",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNav("#contact"); }}
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: "#ffffff",
              textDecoration: "none",
              background: "#2563EB",
              padding: "12px 24px",
              borderRadius: 10,
              textAlign: "center",
            }}
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
