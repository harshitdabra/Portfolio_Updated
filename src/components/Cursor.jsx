import { useEffect, useRef } from "react";
import { T } from "../styles/tokens";

/**
 * Cursor — custom dual-layer cursor.
 * - Dot: snaps to mouse position instantly via direct style mutation (no React re-render).
 * - Ring: lags behind with a lerp RAF loop for a smooth trailing feel.
 * - Ring expands when hovering interactive elements (a, button).
 */
export default function Cursor() {
  const ringRef = useRef(null);
  const dotRef  = useRef(null);

  // raw mouse position
  const mouse   = useRef({ x: -200, y: -200 });
  // lerped ring position
  const lerped  = useRef({ x: -200, y: -200 });
  const hovered = useRef(false);
  const rafId   = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };

      // dot follows immediately — no re-render, just DOM write
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
      }
    };

    const onEnter = () => { hovered.current = true; };
    const onLeave = () => { hovered.current = false; };

    // track all interactive elements (including ones added later)
    const attachListeners = () => {
      document.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };

    attachListeners();
    window.addEventListener("mousemove", onMove);

    // RAF loop — lerp ring toward mouse
    const tick = () => {
      lerped.current.x += (mouse.current.x - lerped.current.x) * 0.12;
      lerped.current.y += (mouse.current.y - lerped.current.y) * 0.12;

      if (ringRef.current) {
        const size = hovered.current ? 52 : 34;
        ringRef.current.style.width  = `${size}px`;
        ringRef.current.style.height = `${size}px`;
        ringRef.current.style.transform =
          `translate(${lerped.current.x - size / 2}px, ${lerped.current.y - size / 2}px)`;
        ringRef.current.style.borderColor = hovered.current
          ? T.accent
          : "rgba(200,245,224,0.35)";
      }

      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  const ringBase = {
    position:        "fixed",
    top:             0,
    left:            0,
    width:           34,
    height:          34,
    border:          "1px solid rgba(200,245,224,0.35)",
    borderRadius:    "50%",
    pointerEvents:   "none",
    zIndex:          9999,
    willChange:      "transform, width, height",
    transition:      "width 0.25s ease, height 0.25s ease, border-color 0.25s ease",
  };

  const dotBase = {
    position:      "fixed",
    top:           0,
    left:          0,
    width:         6,
    height:        6,
    background:    T.accent,
    borderRadius:  "50%",
    pointerEvents: "none",
    zIndex:        9999,
    willChange:    "transform",
  };

  return (
    <>
      <div className="cursor" ref={ringRef} style={ringBase} />
      <div className="cursor" ref={dotRef}  style={dotBase}  />
    </>
  );
}
