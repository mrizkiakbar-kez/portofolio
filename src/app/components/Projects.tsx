import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "HealthTrack Dashboard",
    description:
      "A comprehensive health monitoring web app with real-time data visualization, personalized insights, and goal tracking features designed for wellness enthusiasts.",
    image: "🏥",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    tags: ["Figma", "React", "CSS", "JavaScript"],
    category: "UI/UX + Dev",
    github: "#",
    live: "#",
  },
  {
    title: "EduLearn Platform",
    description:
      "An interactive e-learning platform with course management, progress tracking, quizzes, and a clean student dashboard for an enhanced online learning experience.",
    image: "📚",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    tags: ["HTML", "CSS", "JavaScript", "MySQL"],
    category: "Full Stack",
    github: "#",
    live: "#",
  },
  {
    title: "ShopMate UI Kit",
    description:
      "A comprehensive e-commerce design system and component library built in Figma, covering 60+ components with dark/light variants and detailed documentation.",
    image: "🛒",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    tags: ["Figma", "Design System", "Prototyping"],
    category: "Design",
    github: "#",
    live: "#",
  },
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#ffffff",
        borderRadius: 24,
        overflow: "hidden",
        border: "1px solid rgba(0,0,0,0.06)",
        boxShadow: hovered
          ? "0 24px 64px rgba(0,0,0,0.12)"
          : "0 4px 16px rgba(0,0,0,0.04)",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          height: 220,
          background: project.gradient,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            fontSize: 72,
            transform: hovered ? "scale(1.15) rotate(-5deg)" : "scale(1)",
            transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          {project.image}
        </div>
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(8px)",
            borderRadius: 100,
            padding: "4px 12px",
            fontFamily: "Inter, sans-serif",
            fontSize: 11,
            fontWeight: 600,
            color: "#ffffff",
            letterSpacing: "0.5px",
          }}
        >
          {project.category}
        </div>

        {/* Hover overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        >
          <a
            href={project.github}
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "rgba(255,255,255,0.2)",
              backdropFilter: "blur(8px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.3)",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.35)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
          >
            <Github size={18} />
          </a>
          <a
            href={project.live}
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "rgba(255,255,255,0.2)",
              backdropFilter: "blur(8px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.3)",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.35)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
          >
            <ExternalLink size={18} />
          </a>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 16, flexGrow: 1 }}>
        <h3
          style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: 20,
            fontWeight: 700,
            color: "#0F172A",
            margin: 0,
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            color: "#64748B",
            lineHeight: 1.7,
            margin: 0,
            flexGrow: 1,
          }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 12,
                fontWeight: 500,
                color: "#2563EB",
                background: "rgba(37,99,235,0.08)",
                padding: "4px 12px",
                borderRadius: 100,
                border: "1px solid rgba(37,99,235,0.12)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={project.live}
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            fontWeight: 600,
            color: "#2563EB",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginTop: 4,
            padding: "12px 20px",
            borderRadius: 12,
            border: "1px solid rgba(37,99,235,0.2)",
            background: "rgba(37,99,235,0.04)",
            transition: "all 0.2s",
            justifyContent: "center",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#2563EB";
            e.currentTarget.style.color = "#ffffff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(37,99,235,0.04)";
            e.currentTarget.style.color = "#2563EB";
          }}
        >
          View Project <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "120px 32px",
        background: "#ffffff",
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
            My Work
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
            Featured <span style={{ color: "#2563EB" }}>Projects</span>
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
            A selection of projects that showcase my design thinking and development skills.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: 28,
          }}
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 56 }}>
          <a
            href="#"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 15,
              fontWeight: 600,
              color: "#2563EB",
              textDecoration: "none",
              border: "2px solid #2563EB",
              padding: "14px 36px",
              borderRadius: 12,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2563EB";
              e.currentTarget.style.color = "#ffffff";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#2563EB";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            View All Projects <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
