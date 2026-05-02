import Reveal from "./Reveal";
import { T } from "../styles/tokens";

/**
 * SectionHeader — numbered heading used at the top of every section.
 *
 * @param {string} num   — zero-padded number e.g. "01"
 * @param {string} title — section name
 * @param {string} count — optional suffix e.g. "(4 roles)"
 */
export default function SectionHeader({ num, title, count }) {
  return (
    <Reveal>
      <div
        style={{
          display:       "flex",
          alignItems:    "baseline",
          gap:           "0.8rem",
          marginBottom:  "4.5rem",
          paddingBottom: "1.2rem",
          borderBottom:  `1px solid ${T.border}`,
        }}
      >
        <span style={{ fontFamily: T.mono, fontSize: "0.58rem", letterSpacing: "0.1em", color: T.muted }}>
          {num}
        </span>
        <span
          style={{
            fontFamily:    T.display,
            fontSize:      "clamp(1.3rem, 3vw, 1.9rem)",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color:         T.text,
          }}
        >
          {title}
        </span>
        {count && (
          <span style={{ fontFamily: T.mono, fontSize: "0.58rem", color: T.muted, marginLeft: "auto" }}>
            {count}
          </span>
        )}
      </div>
    </Reveal>
  );
}
