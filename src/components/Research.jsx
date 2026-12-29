import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { T } from "../styles/tokens";
import { reports, samples, coverage, dashboards, published, duneProfile } from "../data/research";

const mono = {
  fontFamily:    T.mono,
  fontSize:      "0.62rem",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color:         T.muted2,
};
const body = {
  fontFamily: T.sans,
  fontSize:   "0.88rem",
  fontWeight: 300,
  color:      T.muted2,
  lineHeight: 1.7,
};
const title = {
  fontFamily:    T.display,
  fontSize:      "0.95rem",
  letterSpacing: "0.03em",
  textTransform: "uppercase",
  color:         T.text,
  lineHeight:    1.4,
};
const line = `1px solid ${T.border}`;

function SubHead({ children, href, linkLabel, first }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", margin: first ? "0 0 1.4rem" : "4.5rem 0 1.4rem" }}>
      <h3 style={{ ...mono, fontWeight: 400, color: T.accent }}>{children}</h3>
      {href && <TextLink href={href}>{linkLabel}</TextLink>}
    </div>
  );
}

function TextLink({ href, children, download }) {
  const [hov, setHov] = useState(false);
  const external = !href.startsWith("mailto:") && !download;
  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ ...mono, color: hov ? T.accent : T.text, textDecoration: "none", whiteSpace: "nowrap", transition: "color 0.2s" }}
    >
      {children} ↗
    </a>
  );
}

function Report({ report }) {
  const href = report.href
    || `mailto:dabraharshit@gmail.com?subject=${encodeURIComponent(`Request: ${report.title}`)}`;
  return (
    <div style={{ border: line, marginBottom: "-1px", padding: "2.6rem 2.8rem" }} className="pad-card">
      <div className="stack" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1rem" }}>
        <h4 style={{ ...title, fontWeight: 400, fontSize: "1.1rem" }}>{report.title}</h4>
        <span style={{ ...mono, whiteSpace: "nowrap" }}>{report.date}</span>
      </div>
      <p style={{ ...body, margin: "0.7rem 0 1.6rem", maxWidth: 620 }}>{report.desc}</p>

      {report.findings.length > 0 && (
        <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2.2rem", marginBottom: "1.8rem" }}>
          {report.findings.map((f) => (
            <div key={f.stat} style={{ borderTop: `1px solid ${T.borderH}`, paddingTop: "1.1rem" }}>
              <div style={{ ...title, fontSize: "1.15rem", color: T.accent, marginBottom: "0.6rem" }}>{f.stat}</div>
              <p style={body}>{f.text}</p>
            </div>
          ))}
        </div>
      )}
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <TextLink href={href}>{report.href ? "Read report" : "Request copy"}</TextLink>
        {report.href && <TextLink href={report.href} download={fileName(report.href)}>Download PDF</TextLink>}
      </div>
    </div>
  );
}

const fileName = (href) => href.split("/").pop();

function Sample({ item }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display:        "flex",
        flexDirection:  "column",
        padding:        "1.9rem",
        background:     hov ? T.surface : T.bg,
        textDecoration: "none",
        transition:     "background 0.25s",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", marginBottom: "0.9rem" }}>
        <span style={{ ...mono, color: T.accent }}>{item.tag}</span>
        <span style={{ ...mono, whiteSpace: "nowrap" }}>{item.date}</span>
      </div>
      <div style={{ ...title, fontSize: "0.78rem", color: hov ? T.accent : T.text, marginBottom: "0.7rem", transition: "color 0.2s" }}>
        {item.title}
      </div>
      <p style={{ ...body, fontSize: "0.84rem", marginBottom: "1.2rem" }}>{item.desc}</p>
      <span style={{ ...mono, color: hov ? T.accent : T.text, marginTop: "auto", transition: "color 0.2s" }}>Read PDF ↗</span>
    </a>
  );
}

function Dashboard({ item }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display:        "block",
        padding:        "1.9rem",
        background:     hov ? T.surface : T.bg,
        textDecoration: "none",
        transition:     "background 0.25s",
      }}
    >
      <div style={{ ...title, fontSize: "0.78rem", color: hov ? T.accent : T.text, marginBottom: "0.7rem", transition: "color 0.2s" }}>
        {item.title} ↗
      </div>
      <p style={{ ...body, fontSize: "0.84rem" }}>{item.desc}</p>
    </a>
  );
}

function Article({ item }) {
  return (
    <li
      className="stack"
      style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "2rem", padding: "1.2rem 0", borderBottom: line }}
    >
      <span style={{ ...body, fontSize: "0.95rem", color: T.text }}>{item.title}</span>
      {item.href
        ? <TextLink href={item.href}>{item.outlet}, {item.date}</TextLink>
        : <span style={{ ...mono, whiteSpace: "nowrap" }}>{item.outlet}, {item.date}</span>}
    </li>
  );
}

export default function Research() {
  // 1px gaps over a border-coloured backing draw the cell dividers at any column count
  const cells = { display: "grid", gap: 1, background: "#1a1a1a", border: line };

  return (
    <section id="research" className="section" style={{ maxWidth: T.maxW, margin: "0 auto", padding: T.sectionPad }}>
      <SectionHeader num="02" title="Research" />

      <Reveal>
        <SubHead first>Reports</SubHead>
        {reports.map((r) => <Report key={r.title} report={r} />)}
      </Reveal>

      <Reveal>
        <div id="samples" style={{ scrollMarginTop: "6rem" }}>
          <SubHead>Writing samples</SubHead>
          <div className="grid-3" style={{ ...cells, gridTemplateColumns: "repeat(3, 1fr)" }}>
            {samples.map((s) => <Sample key={s.title} item={s} />)}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <SubHead>Markets I cover</SubHead>
        <div className="grid-4" style={{ ...cells, gridTemplateColumns: "repeat(4, 1fr)" }}>
          {coverage.map((c) => (
            <div key={c.market} style={{ background: T.bg, padding: "1.6rem 1.7rem" }}>
              <div style={{ ...title, fontSize: "0.78rem", marginBottom: "0.6rem" }}>{c.market}</div>
              <p style={{ ...body, fontSize: "0.82rem" }}>{c.focus}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <SubHead href={duneProfile} linkLabel="All 11 on Dune">On-chain dashboards</SubHead>
        <div className="grid-3" style={{ ...cells, gridTemplateColumns: "repeat(3, 1fr)" }}>
          {dashboards.map((d) => <Dashboard key={d.title} item={d} />)}
        </div>
      </Reveal>

      <Reveal>
        <SubHead>Selected published work</SubHead>
        <ul style={{ listStyle: "none", borderTop: line }}>
          {published.map((p) => <Article key={p.title} item={p} />)}
        </ul>
      </Reveal>
    </section>
  );
}
