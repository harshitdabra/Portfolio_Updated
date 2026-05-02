import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { T } from "../styles/tokens";
import { education } from "../data/education";

function EduCard({ item, isLast }) {
  return (
    <Reveal>
      <div
        style={{
          padding:     "2.5rem 2.8rem",
          borderRight: isLast ? "none" : `1px solid ${T.border}`,
        }}
      >
        <div
          style={{
            fontFamily:    T.display,
            fontSize:      "0.85rem",
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            color:         T.text,
            marginBottom:  "0.5rem",
            lineHeight:    1.4,
          }}
        >
          {item.degree}
        </div>
        <div
          style={{
            fontFamily:    T.mono,
            fontSize:      "0.6rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color:         T.muted2,
            marginBottom:  "0.4rem",
          }}
        >
          {item.field}
        </div>
        <div style={{ fontFamily: T.mono, fontSize: "0.57rem", letterSpacing: "0.06em", color: T.muted }}>
          {item.years}
        </div>
      </div>
    </Reveal>
  );
}

export default function Education() {
  return (
    <section style={{ maxWidth: T.maxW, margin: "0 auto", padding: "0 3.5rem 8rem" }}>
      <SectionHeader num="04" title="Education" />

      <div
        style={{
          display:             "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          border:              `1px solid ${T.border}`,
        }}
      >
        {education.map((item, i) => (
          <EduCard key={i} item={item} isLast={i === education.length - 1} />
        ))}
      </div>
    </section>
  );
}
