import { GraduationCap, Target, User } from "lucide-react";

export function About() {
  return (
    <section
      id="about"
      style={{
        padding: "120px 32px",
        background: "#ffffff",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Section header */}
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
            About Me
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
            Crafting Digital Experiences
            <br />
            <span style={{ color: "#2563EB" }}>with Purpose</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Image */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: -16,
                left: -16,
                width: "calc(100% - 32px)",
                height: "calc(100% - 32px)",
                border: "2px solid rgba(37,99,235,0.15)",
                borderRadius: 24,
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 1,
                background: "linear-gradient(145deg, #DBEAFE, #EFF6FF, #E0E7FF)",
                borderRadius: 24,
                overflow: "hidden",
                aspectRatio: "4/5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 16,
                boxShadow: "0 20px 60px rgba(37,99,235,0.12)",
              }}
            >
              <div
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #2563EB, #7C3AED)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <User size={48} color="#ffffff" />
              </div>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748B" }}>
                Profile Image
              </span>

              {/* Experience badge */}
              <div
                style={{
                  position: "absolute",
                  bottom: 32,
                  right: -20,
                  background: "#2563EB",
                  borderRadius: 16,
                  padding: "16px 20px",
                  boxShadow: "0 8px 24px rgba(37,99,235,0.4)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 28, fontWeight: 700, color: "#ffffff", lineHeight: 1 }}>3+</div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.8)", marginTop: 4 }}>Years of<br />Learning</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <div>
              <h3
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#0F172A",
                  marginBottom: 16,
                  lineHeight: 1.3,
                }}
              >
                Hi! I'm Rizki —<br />Student & Creator
              </h3>
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 16,
                  lineHeight: 1.8,
                  color: "#64748B",
                  margin: 0,
                }}
              >
                I'm a passionate university student specializing in UI/UX Design and Web Development.
                I believe great design is invisible — it simply works. My approach combines analytical
                thinking with creative intuition to build interfaces that users genuinely love.
              </p>
            </div>

            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 16,
                lineHeight: 1.8,
                color: "#64748B",
                margin: 0,
              }}
            >
              When I'm not designing or coding, I explore design systems, contribute to open-source
              projects, and stay current with the latest trends in human-computer interaction
              and frontend development.
            </p>

            {/* Education card */}
            <div
              style={{
                background: "#F8FAFC",
                borderRadius: 16,
                padding: "24px",
                border: "1px solid rgba(0,0,0,0.06)",
                display: "flex",
                gap: 16,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: "rgba(37,99,235,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={22} color="#2563EB" />
              </div>
              <div>
                <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 15, fontWeight: 600, color: "#0F172A" }}>
                  Bachelor of Science in Information Technology
                </div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748B", marginTop: 4 }}>
                  University of Technology · 2022 – Present
                </div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#2563EB", marginTop: 6, fontWeight: 500 }}>
                  GPA: 3.85 / 4.00 · Dean's List
                </div>
              </div>
            </div>

            {/* Career goal */}
            <div
              style={{
                background: "linear-gradient(135deg, rgba(37,99,235,0.06), rgba(245,158,11,0.04))",
                borderRadius: 16,
                padding: "24px",
                border: "1px solid rgba(37,99,235,0.1)",
                display: "flex",
                gap: 16,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: "rgba(245,158,11,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Target size={22} color="#F59E0B" />
              </div>
              <div>
                <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 15, fontWeight: 600, color: "#0F172A" }}>
                  Career Goal
                </div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748B", marginTop: 4, lineHeight: 1.7 }}>
                  To join a product-focused team where I can bridge the gap between design
                  and engineering, creating software that is both beautiful and technically excellent.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
