import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { T } from "../styles/tokens";
import { education } from "../data/education";

function EduCard({ item }) {
  return (
    <Reveal>
      <div
        style={{
          padding: "2.5rem 2.8rem",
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
    <section className="section" style={{ maxWidth: T.maxW, margin: "0 auto", padding: T.sectionPad }}>
      <SectionHeader num="05" title="Education" />

      <div
        className="grid-3 cells"
        style={{
          display:             "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          border:              `1px solid ${T.border}`,
        }}
      >
        {education.map((item, i) => (
          <EduCard key={i} item={item} />
        ))}
      </div>
    </section>
  );
}
