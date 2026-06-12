import { useState } from "react";

const skills = [
  {
    name: "HTML",
    icon: "🌐",
    level: 92,
    color: "#E34F26",
    bg: "rgba(227,79,38,0.08)",
    description: "Semantic markup, accessibility, SEO best practices",
    category: "Frontend",
  },
  {
    name: "CSS",
    icon: "🎨",
    level: 88,
    color: "#264DE4",
    bg: "rgba(38,77,228,0.08)",
    description: "Flexbox, Grid, animations, responsive design",
    category: "Frontend",
  },
  {
    name: "JavaScript",
    icon: "⚡",
    level: 80,
    color: "#F7DF1E",
    bg: "rgba(247,223,30,0.1)",
    description: "ES6+, DOM manipulation, async/await, APIs",
    category: "Frontend",
  },
  {
    name: "Figma",
    icon: "✦",
    level: 90,
    color: "#A259FF",
    bg: "rgba(162,89,255,0.08)",
    description: "UI design, prototyping, design systems, auto layout",
    category: "Design",
  },
  {
    name: "MySQL",
    icon: "🗄️",
    level: 72,
    color: "#00758F",
    bg: "rgba(0,117,143,0.08)",
    description: "Database design, queries, normalization",
    category: "Backend",
  },
  {
    name: "GitHub",
    icon: "⌥",
    level: 85,
    color: "#24292E",
    bg: "rgba(36,41,46,0.08)",
    description: "Version control, branching, pull requests, CI/CD",
    category: "Tools",
  },
];

function SkillCard({ skill }: { skill: typeof skills[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#ffffff",
        borderRadius: 20,
        padding: 28,
        border: hovered ? `1px solid ${skill.color}30` : "1px solid rgba(0,0,0,0.06)",
        boxShadow: hovered
          ? `0 16px 48px ${skill.color}18`
          : "0 4px 16px rgba(0,0,0,0.04)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      {/* Icon & category */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: skill.bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            transition: "transform 0.3s",
            transform: hovered ? "scale(1.1) rotate(-5deg)" : "scale(1)",
          }}
        >
          {skill.icon}
        </div>
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 11,
            fontWeight: 600,
            color: skill.color,
            background: skill.bg,
            padding: "4px 10px",
            borderRadius: 100,
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          {skill.category}
        </span>
      </div>

      {/* Name */}
      <div>
        <h3
          style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            color: "#0F172A",
            margin: 0,
          }}
        >
          {skill.name}
        </h3>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 13,
            color: "#94A3B8",
            marginTop: 4,
            lineHeight: 1.5,
          }}
        >
          {skill.description}
        </p>
      </div>

      {/* Progress bar */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#64748B", fontWeight: 500 }}>
            Proficiency
          </span>
          <span
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: 13,
              fontWeight: 700,
              color: skill.color,
            }}
          >
            {skill.level}%
          </span>
        </div>
        <div
          style={{
            height: 6,
            background: "#F1F5F9",
            borderRadius: 100,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${skill.level}%`,
              background: `linear-gradient(90deg, ${skill.color}aa, ${skill.color})`,
              borderRadius: 100,
              transition: "width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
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
            My Skills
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
            Tools & Technologies<br />
            <span style={{ color: "#2563EB" }}>I Work With</span>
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
            A focused set of tools I've mastered to build beautiful and functional digital products.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
