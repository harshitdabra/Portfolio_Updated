import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { T } from "../styles/tokens";
import { projects } from "../data/projects";

/* ── Small link button ── */
function ProjLink({ href, label }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily:    T.mono,
        fontSize:      "0.58rem",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color:         hov ? T.accent : T.muted2,
        textDecoration: "none",
        border:        `1px solid ${hov ? "rgba(200,245,224,0.35)" : T.border}`,
        padding:       "0.22rem 0.6rem",
        borderRadius:  2,
        transition:    "color 0.2s, border-color 0.2s",
      }}
    >
      {label}
    </a>
  );
}

/* ── Single project card ── */
function ProjectCard({ project, index }) {
  const [hov, setHov] = useState(false);

  return (
    <Reveal delay={index * 0.04}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          padding:       "2.8rem",
          display:       "flex",
          flexDirection: "column",
          height:        "100%",
          position:      "relative",
          overflow:      "hidden",
          background:    hov ? "rgba(200,245,224,0.025)" : "transparent",
          transition:    "background 0.35s ease",
        }}
      >
        {/* Top accent line — fades in on hover */}
        <div
          style={{
            position:   "absolute",
            top:        0,
            left:       0,
            right:      0,
            height:     1,
            background: `linear-gradient(90deg, transparent, ${T.accent}, transparent)`,
            opacity:    hov ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}
        />

        {/* Left accent bar */}
        <div
          style={{
            position:   "absolute",
            top:        0,
            left:       0,
            bottom:     0,
            width:      1,
            background: T.accent,
            opacity:    hov ? 0.7 : 0,
            transition: "opacity 0.4s ease",
          }}
        />

        {/* Card top row */}
        <div
          style={{
            display:        "flex",
            alignItems:     "flex-start",
            justifyContent: "space-between",
            marginBottom:   "1.8rem",
          }}
        >
          <span style={{ fontFamily: T.mono, fontSize: "0.57rem", letterSpacing: "0.1em", color: T.muted }}>
            {project.num}
          </span>
          <div style={{ display: "flex", gap: "0.4rem" }}>
            {project.live && <ProjLink href={project.live} label="Live ↗" />}
            {project.repo && <ProjLink href={project.repo} label="GitHub ↗" />}
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily:    T.display,
            fontSize:      "0.95rem",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color:         hov ? "#ffffff" : T.text,
            marginBottom:  "1rem",
            lineHeight:    1.3,
            transition:    "color 0.3s ease",
          }}
        >
          {project.title}
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: T.sans,
            fontSize:   "0.88rem",
            fontWeight: 300,
            color:      hov ? "#c8c8c8" : T.muted2,
            lineHeight: 1.78,
            flex:       1,
            marginBottom: "1.8rem",
            transition: "color 0.3s ease",
          }}
        >
          {project.desc}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
          {project.tags.map((tag) => {
            const isLive = tag === "Live";
            return (
              <span
                key={tag}
                style={{
                  fontFamily:    T.mono,
                  fontSize:      "0.6rem",
                  letterSpacing: "0.04em",
                  padding:       "0.22rem 0.6rem",
                  border:        `1px solid ${
                    isLive
                      ? "rgba(200,245,224,0.3)"
                      : hov
                      ? "rgba(255,255,255,0.12)"
                      : T.border
                  }`,
                  color:      isLive ? T.accent : hov ? "#c8c8c8" : T.muted,
                  background: isLive ? T.accentDim : "transparent",
                  borderRadius: 2,
                  transition: "border-color 0.3s, color 0.3s",
                }}
              >
                {tag}
              </span>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      style={{ maxWidth: T.maxW, margin: "0 auto", padding: T.sectionPad }}
    >
      <SectionHeader num="02" title="Projects" count={`(${projects.length})`} />

      <div
        style={{
          display:             "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          border:              `1px solid ${T.border}`,
        }}
      >
        {projects.map((p, i) => {
          const isEven      = i % 2 === 0;
          const isLast      = i === projects.length - 1;
          const isSecondLast = i === projects.length - 2;

          return (
            <div
              key={i}
              style={{
                gridColumn:  p.wide ? "span 2" : "span 1",
                borderBottom: (isLast || (p.wide && isLast)) ? "none"
                              : isSecondLast && !p.wide ? "none"
                              : `1px solid ${T.border}`,
                borderRight: (!p.wide && isEven) ? `1px solid ${T.border}` : "none",
              }}
            >
              <ProjectCard project={p} index={i} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
