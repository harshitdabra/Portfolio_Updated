import { useReveal } from "../hooks/useReveal";

/**
 * Reveal — wraps children in a fade-up animation when they enter the viewport.
 *
 * @param {React.ReactNode} children
 * @param {number}          delay   — stagger delay in seconds
 * @param {object}          style   — extra inline styles on the wrapper div
 */
export default function Reveal({ children, delay = 0, style = {} }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? "none" : "translateY(24px)",
        transition: `opacity 0.75s ${delay}s cubic-bezier(.16,1,.3,1),
                     transform 0.75s ${delay}s cubic-bezier(.16,1,.3,1)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
