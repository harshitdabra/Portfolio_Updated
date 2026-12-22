import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { T } from "../styles/tokens";
import { experience } from "../data/experience";

function ExpItem({ item, isLast, index }) {
  return (
    <Reveal delay={index * 0.05}>
      <div
        className="exp-row"
        style={{
          display:             "grid",
          gridTemplateColumns: "200px 1fr",
          gap:                 "3rem",
          padding:             "3.5rem 0",
          borderBottom:        isLast ? "none" : `1px solid ${T.border}`,
        }}
      >
        {/* Left — period + badge */}
        <div>
          <div
            style={{
              fontFamily:    T.mono,
              fontSize:      "0.6rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color:         T.muted,
              marginBottom:  "0.5rem",
            }}
          >
            {item.period}
          </div>

          {item.current && (
            <div
              style={{
                display:    "inline-flex",
                alignItems: "center",
                gap:        "0.4rem",
                fontFamily: T.mono,
                fontSize:   "0.57rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color:      T.green,
              }}
            >
              <span
                style={{
                  width:     5,
                  height:    5,
                  borderRadius: "50%",
                  background: T.green,
                  display:   "inline-block",
                  animation: "blink 2.8s infinite",
                }}
              />
              Current
            </div>
          )}
        </div>

        {/* Right — role + bullets */}
        <div>
          <div
            style={{
              fontFamily:    T.display,
              fontSize:      "1.1rem",
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              color:         T.text,
              marginBottom:  "0.3rem",
              lineHeight:    1.3,
            }}
          >
            {item.role}
          </div>

          <div
            style={{
              fontFamily:    T.mono,
              fontSize:      "0.6rem",
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              color:         T.muted2,
              marginBottom:  "1.6rem",
            }}
          >
            {item.company}
          </div>

          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {item.bullets.map((bullet, bi) => (
              <li
                key={bi}
                style={{
                  fontFamily:  T.sans,
                  fontSize:    "0.95rem",
                  fontWeight:  300,
                  color:       T.muted2,
                  lineHeight:  1.75,
                  paddingLeft: "1.5rem",
                  position:    "relative",
                }}
              >
                <span style={{ position: "absolute", left: 0, color: T.muted, fontSize: "0.72rem" }}>/</span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <section
      id="work"
      className="section"
      style={{ maxWidth: T.maxW, margin: "0 auto", padding: T.sectionPad }}
    >
      <SectionHeader num="01" title="Experience" count={`(${experience.length} roles)`} />

      {experience.map((item, i) => (
        <ExpItem
          key={i}
          item={item}
          index={i}
          isLast={i === experience.length - 1}
        />
      ))}
    </section>
  );
}
