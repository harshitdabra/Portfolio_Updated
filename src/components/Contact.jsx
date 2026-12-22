import { useState } from "react";
import Reveal from "./Reveal";
import { T } from "../styles/tokens";

const LINKS = [
  { label: "Email",    value: "dabraharshit@gmail.com",       href: "mailto:dabraharshit@gmail.com"          },
  { label: "LinkedIn", value: "linkedin.com/in/harshitdabra", href: "https://www.linkedin.com/in/harshitdabra/" },
  { label: "GitHub",   value: "github.com/harshitdabra",      href: "https://github.com/harshitdabra"         },
  { label: "Dune",     value: "dune.com/harshit_dabra",       href: "https://dune.com/harshit_dabra"          },
  { label: "Phone",    value: "+971 58 595 0197",              href: "tel:+971585950197"                      },
];

function ContactLink({ label, value, href }) {
  const [hov, setHov] = useState(false);
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display:       "flex",
        alignItems:    "center",
        gap:           "1rem",
        padding:       "1.35rem 0",
        borderBottom:  `1px solid ${hov ? T.borderH : T.border}`,
        textDecoration: "none",
        transition:    "border-color 0.25s",
      }}
    >
      <span
        style={{
          fontFamily:    T.mono,
          fontSize:      "0.57rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color:         T.muted,
          width:         72,
          flexShrink:    0,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: T.sans,
          fontSize:   "0.9rem",
          color:      hov ? T.text : T.muted2,
          flex:       1,
          transition: "color 0.2s",
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontSize:   "0.75rem",
          color:      hov ? T.text : T.muted,
          transform:  hov ? "translate(4px, -4px)" : "none",
          transition: "transform 0.2s, color 0.2s",
        }}
      >
        ↗
      </span>
    </a>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      style={{ borderTop: `1px solid ${T.border}` }}
    >
      <div
        className="section grid-2"
        style={{
          maxWidth:            T.maxW,
          margin:              "0 auto",
          padding:             T.sectionPad,
          display:             "grid",
          gridTemplateColumns: "1fr 1fr",
          gap:                 "7rem",
          alignItems:          "end",
        }}
      >
        {/* Left — heading */}
        <Reveal>
          <div
            style={{
              fontFamily:    T.display,
              fontSize:      "clamp(2rem, 5vw, 4rem)",
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              lineHeight:    1.05,
              marginBottom:  "1.2rem",
            }}
          >
            <span style={{ display: "block", color: T.text }}>Let's Work</span>
            <span
              style={{
                display:          "block",
                WebkitTextStroke: `1px rgba(240,236,228,0.22)`,
                color:            "transparent",
              }}
            >
              Together.
            </span>
          </div>
          <p
            style={{
              fontFamily: T.sans,
              fontSize:   "0.9rem",
              fontWeight: 300,
              color:      T.muted2,
              lineHeight: 1.8,
            }}
          >
            Open to market research, on-chain analytics and research writing.
            <br />
            Based in Dubai, open to remote worldwide.
          </p>
        </Reveal>

        {/* Right — links */}
        <Reveal delay={0.1}>
          <div style={{ borderTop: `1px solid ${T.border}` }}>
            {LINKS.map((link) => (
              <ContactLink key={link.label} {...link} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
