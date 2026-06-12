import { ArrowDown, Download } from "lucide-react";

export function Hero() {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 50%, #F8FAFC 100%)",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 72,
      }}
    >
      {/* Decorative blobs */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "-5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5%",
          left: "-8%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      {/* Decorative ring */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "15%",
          width: 120,
          height: 120,
          borderRadius: "50%",
          border: "2px dashed rgba(37,99,235,0.2)",
          pointerEvents: "none",
          animation: "spin 20s linear infinite",
        }}
      />
      {/* Decorative dot grid */}
      <div
        style={{
          position: "absolute",
          top: "60%",
          left: "5%",
          width: 160,
          height: 160,
          backgroundImage: "radial-gradient(circle, rgba(37,99,235,0.15) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 32px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
          width: "100%",
        }}
        className="hero-grid"
      >
        {/* Text content */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(37,99,235,0.08)",
              border: "1px solid rgba(37,99,235,0.15)",
              borderRadius: 100,
              padding: "6px 16px",
              width: "fit-content",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#22C55E",
                display: "inline-block",
                animation: "pulse 2s infinite",
              }}
            />
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 13,
                fontWeight: 500,
                color: "#2563EB",
              }}
            >
              Available for opportunities
            </span>
          </div>

          <div>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 18,
                fontWeight: 500,
                color: "#64748B",
                marginBottom: 8,
              }}
            >
              Hello, I'm
            </p>
            <h1
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "clamp(44px, 6vw, 72px)",
                fontWeight: 800,
                color: "#0F172A",
                lineHeight: 1.1,
                letterSpacing: "-2px",
                margin: 0,
              }}
            >
              Rizki
            </h1>
            <div
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "clamp(20px, 2.5vw, 28px)",
                fontWeight: 600,
                marginTop: 8,
              }}
            >
              <span style={{ color: "#2563EB" }}>UI/UX Designer</span>
              <span style={{ color: "#94A3B8", margin: "0 8px" }}>&</span>
              <span style={{ color: "#1E293B" }}>Web Developer</span>
            </div>
          </div>

          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              lineHeight: 1.8,
              color: "#64748B",
              maxWidth: 480,
              margin: 0,
            }}
          >
            I craft beautiful, user-centered digital experiences where design meets code.
            Passionate about turning complex problems into elegant, intuitive solutions
            that delight users and drive real impact.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 15,
                fontWeight: 600,
                color: "#ffffff",
                textDecoration: "none",
                background: "#2563EB",
                padding: "14px 32px",
                borderRadius: 12,
                transition: "all 0.2s",
                boxShadow: "0 6px 20px rgba(37,99,235,0.35)",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "#1D4ED8";
                el.style.transform = "translateY(-2px)";
                el.style.boxShadow = "0 10px 28px rgba(37,99,235,0.45)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "#2563EB";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "0 6px 20px rgba(37,99,235,0.35)";
              }}
            >
              View My Work
            </a>
            <a
              href="#"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 15,
                fontWeight: 600,
                color: "#0F172A",
                textDecoration: "none",
                background: "#ffffff",
                padding: "14px 32px",
                borderRadius: 12,
                transition: "all 0.2s",
                boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                border: "1px solid rgba(0,0,0,0.08)",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(-2px)";
                el.style.boxShadow = "0 6px 20px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)";
              }}
            >
              <Download size={16} />
              Download CV
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 40, marginTop: 8 }}>
            {[
              { value: "15+", label: "Projects Done" },
              { value: "3+", label: "Years Learning" },
              { value: "100%", label: "Passion" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#0F172A",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 13,
                    color: "#94A3B8",
                    marginTop: 4,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile image */}
        <div style={{ display: "flex", justifyContent: "center", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: -20,
              background: "linear-gradient(135deg, rgba(37,99,235,0.12), rgba(245,158,11,0.08))",
              borderRadius: "50%",
              filter: "blur(40px)",
            }}
          />
          <div
            style={{
              position: "relative",
              width: 380,
              height: 380,
              borderRadius: "40% 60% 60% 40% / 60% 30% 70% 40%",
              overflow: "hidden",
              border: "4px solid #ffffff",
              boxShadow: "0 30px 80px rgba(37,99,235,0.2), 0 0 0 8px rgba(37,99,235,0.06)",
              animation: "morphing 8s ease-in-out infinite",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "linear-gradient(145deg, #DBEAFE 0%, #EFF6FF 40%, #BFDBFE 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #2563EB, #7C3AED)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: 48,
                    fontWeight: 700,
                    color: "#ffffff",
                  }}
                >
                  U
                </span>
              </div>
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 14,
                  color: "#64748B",
                  fontWeight: 500,
                }}
              >
                Profile Photo
              </span>
            </div>
          </div>

          {/* Floating badge — design */}
          <div
            style={{
              position: "absolute",
              top: 30,
              right: -10,
              background: "#ffffff",
              borderRadius: 14,
              padding: "10px 16px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              gap: 8,
              animation: "float 3s ease-in-out infinite",
            }}
          >
            <span style={{ fontSize: 20 }}>🎨</span>
            <div>
              <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, fontWeight: 600, color: "#0F172A" }}>UI/UX Design</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94A3B8" }}>Figma Expert</div>
            </div>
          </div>

          {/* Floating badge — code */}
          <div
            style={{
              position: "absolute",
              bottom: 40,
              left: -10,
              background: "#ffffff",
              borderRadius: 14,
              padding: "10px 16px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              gap: 8,
              animation: "float 3s ease-in-out infinite 1.5s",
            }}
          >
            <span style={{ fontSize: 20 }}>💻</span>
            <div>
              <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, fontWeight: 600, color: "#0F172A" }}>Web Dev</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94A3B8" }}>React & More</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          animation: "bounce 2s infinite",
        }}
      >
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94A3B8" }}>Scroll down</span>
        <ArrowDown size={16} color="#94A3B8" />
      </button>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes morphing {
          0%, 100% { border-radius: 40% 60% 60% 40% / 60% 30% 70% 40%; }
          50% { border-radius: 60% 40% 40% 60% / 40% 70% 30% 60%; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
