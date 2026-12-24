import { Sketch } from "./Sketch.jsx";

/* A full-width page section. `className` picks its color field (see index.css). */
export function Section({ id, className = "", children }) {
  return (
    <section id={id} className={`band ${className}`}>
      <Sketch scene={id} />
      <div className="wrap">{children}</div>
    </section>
  );
}

/* Section heading, with an optional supporting line. */
export function STitle({ children, sub }) {
  return (
    <header className="stitle rise">
      <h2>{children}</h2>
      {sub && <p>{sub}</p>}
    </header>
  );
}
