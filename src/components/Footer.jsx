import { T } from "../styles/tokens";

export default function Footer() {
  const monoStyle = {
    fontFamily:    T.mono,
    fontSize:      "0.57rem",
    letterSpacing: "0.07em",
    textTransform: "uppercase",
    color:         T.muted,
  };

  return (
    <footer
      className="footer"
      style={{
        borderTop:      `1px solid ${T.border}`,
        padding:        "1.5rem 3.5rem",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        maxWidth:       T.maxW,
        margin:         "0 auto",
      }}
    >
      <span style={monoStyle}>© 2026 Harshit Dabra</span>
      <span style={monoStyle}>Dubai, UAE · Open to Remote</span>
    </footer>
  );
}
