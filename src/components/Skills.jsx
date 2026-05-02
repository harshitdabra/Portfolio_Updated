import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { T } from "../styles/tokens";
import { skills } from "../data/skills";

/* ── Single skill tag ── */
function SkillTag({ label }) {
  const [hov, setHov] = useState(false);
  return (
    <span
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily:    T.mono,
        fontSize:      "0.7rem",
        letterSpacing: "0.04em",
        padding:       "0.45rem 0.9rem",
        border:        `1px solid ${hov ? T.borderH : T.border}`,
        color:         hov ? T.text : T.muted2,
        background:    hov ? "rgba(255,255,255,0.03)" : "transparent",
        borderRadius:  2,
        transition:    "color 0.2s, border-color 0.2s, background 0.2s",
        display:       "inline-block",
        cursor:        "default",
      }}
    >
      {label}
    </span>
  );
}

/* ── Single skill column ── */
function SkillCol({ col, isLast, index }) {
  return (
    <Reveal delay={index * 0.06}>
      <div
        style={{
          padding:     "2.8rem",
          borderRight: isLast ? "none" : `1px solid ${T.border}`,
          height:      "100%",
        }}
      >
        <div
          style={{
            fontFamily:    T.display,
            fontSize:      "0.62rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color:         T.muted2,
            marginBottom:  "1.8rem",
          }}
        >
          {col.label}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {col.items.map((item) => (
            <SkillTag key={item} label={item} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      style={{ maxWidth: T.maxW, margin: "0 auto", padding: T.sectionPad }}
    >
      <SectionHeader num="03" title="Skills" />

      <div
        style={{
          display:             "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          border:              `1px solid ${T.border}`,
        }}
      >
        {skills.map((col, i) => (
          <SkillCol
            key={col.label}
            col={col}
            index={i}
            isLast={i === skills.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
