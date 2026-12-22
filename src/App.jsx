import Cursor     from "./components/Cursor";
import Nav        from "./components/Nav";
import Hero       from "./components/Hero";
import Experience from "./components/Experience";
import Research   from "./components/Research";
import Projects   from "./components/Projects";
import Skills     from "./components/Skills";
import Education  from "./components/Education";
import Contact    from "./components/Contact";
import Footer     from "./components/Footer";
import { T }      from "./styles/tokens";

/** Full-width horizontal rule */
const Rule = () => (
  <hr
    style={{
      border:    "none",
      borderTop: `1px solid ${T.border}`,
      maxWidth:  T.maxW,
      margin:    "0 auto",
    }}
  />
);

export default function App() {
  return (
    <div style={{ background: T.bg, minHeight: "100vh", color: T.text, fontFamily: T.sans }}>
      <Cursor />
      <Nav />
      <Hero />
      <Rule />
      <Experience />
      <Rule />
      <Research />
      <Rule />
      <Projects />
      <Rule />
      <Skills />
      <Rule />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
