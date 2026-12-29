import { T } from "../styles/tokens";

const STATS = [
  { label: "Base",       value: "Dubai, UAE" },
  { label: "Experience", value: "Nearly 5 Yrs" },
  { label: "Reports",    value: "40+"         },
  { label: "Dune Boards", value: "11"        },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero"
      style={{
        minHeight:      "100vh",
        display:        "flex",
        flexDirection:  "column",
        justifyContent: "flex-end",
        padding:        "0 3.5rem 5rem",
        position:       "relative",
        overflow:       "hidden",
      }}
    >
      {/* Vertical grid lines */}
      {[25, 50, 75].map((pct) => (
        <div
          key={pct}
          style={{
            position:      "absolute",
            top:           0,
            bottom:        0,
            left:          `${pct}%`,
            width:         1,
            background:    T.border,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Content */}
      <div
        style={{
          position:  "relative",
          zIndex:    1,
          animation: "fadeUp 1s 0.1s cubic-bezier(.16,1,.3,1) both",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            fontFamily:    T.mono,
            fontSize:      "0.63rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color:         T.muted2,
            display:       "flex",
            alignItems:    "center",
            gap:           "1rem",
            marginBottom:  "2rem",
          }}
        >
          <span style={{ width: 36, height: 1, background: T.muted, display: "inline-block" }} />
          Markets &amp; Blockchain Research Analyst
        </div>

        {/* Name */}
        <h1
          style={{
            fontFamily:    T.display,
            fontSize:      "clamp(3.2rem, 8.5vw, 9rem)",
            lineHeight:    1,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
            marginBottom:  "3rem",
          }}
        >
          <span style={{ display: "block", color: T.text }}>Harshit</span>
          <span
            style={{
              display:           "block",
              WebkitTextStroke:  `1px rgba(240,236,228,0.22)`,
              color:             "transparent",
            }}
          >
            Dabra
          </span>
        </h1>

        {/* Bottom row */}
        <div
          style={{
            display:        "flex",
            alignItems:     "flex-end",
            justifyContent: "space-between",
            gap:            "2rem",
            flexWrap:       "wrap",
          }}
        >
          <p
            style={{
              maxWidth:   400,
              fontFamily: T.sans,
              fontSize:   "1rem",
              fontWeight: 300,
              color:      T.muted2,
              lineHeight: 1.8,
            }}
          >
            Daily research across crypto, commodities and FX, backed by on-chain data.
            <br />
            I explain what moved a market and show the evidence behind it.
            <br />
            <a
              href="#research"
              style={{
                display:       "inline-block",
                marginTop:     "1.4rem",
                fontFamily:    T.mono,
                fontSize:      "0.66rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color:         T.accent,
                textDecoration: "none",
                borderBottom:  `1px solid ${T.accent}`,
                paddingBottom: "0.2rem",
              }}
            >
              Read my reports and samples ↓
            </a>
          </p>

          {/* Stats */}
          <div className="stats" style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", alignItems: "flex-end", gap: "2.5rem" }}>
            {STATS.map(({ label, value }) => (
              <div key={label} style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                <span style={{ fontFamily: T.mono, fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: T.muted2 }}>
                  {label}
                </span>
                <span style={{ fontFamily: T.display, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", letterSpacing: "0.02em", color: T.text, lineHeight: 1 }}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
