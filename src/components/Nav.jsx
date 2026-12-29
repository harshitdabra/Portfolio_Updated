import { T } from "../styles/tokens";

const NAV_LINKS = [
  { label: "Work",     href: "#work"     },
  { label: "Research", href: "#research" },
  { label: "Samples",  href: "#samples"  },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills"   },
  { label: "Contact",  href: "#contact"  },
];

function NavLink({ label, href }) {
  return (
    <li>
      <a
        href={href}
        style={{
          fontFamily:    T.mono,
          fontSize:      "0.63rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color:         T.muted2,
          textDecoration: "none",
          transition:    "color 0.2s",
        }}
        onMouseEnter={(e) => (e.target.style.color = T.text)}
        onMouseLeave={(e) => (e.target.style.color = T.muted2)}
      >
        {label}
      </a>
    </li>
  );
}

export default function Nav() {
  return (
    <nav
      className="nav"
      style={{
        position:       "fixed",
        top:            0,
        left:           0,
        right:          0,
        zIndex:         100,
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        padding:        "1.4rem 3.5rem",
        background:     "rgba(8,8,8,0.93)",
        backdropFilter: "blur(24px)",
        borderBottom:   `1px solid ${T.border}`,
      }}
    >
      {/* Logo */}
      <a
        href="#"
        style={{
          fontFamily:    T.display,
          fontSize:      "0.72rem",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color:         T.text,
          textDecoration: "none",
        }}
      >
        Harshit Dabra
      </a>

      {/* Links */}
      <ul className="nav-links" style={{ display: "flex", gap: "2.5rem", listStyle: "none" }}>
        {NAV_LINKS.map((l) => (
          <NavLink key={l.href} {...l} />
        ))}
      </ul>

      {/* Status */}
      <div className="nav-status" style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <span
          style={{
            width:     6,
            height:    6,
            borderRadius: "50%",
            background: T.green,
            display:   "inline-block",
            animation: "blink 2.8s ease-in-out infinite",
          }}
        />
        <span
          style={{
            fontFamily:    T.mono,
            fontSize:      "0.6rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color:         T.muted2,
          }}
        >
          Open to work
        </span>
      </div>
    </nav>
  );
}
