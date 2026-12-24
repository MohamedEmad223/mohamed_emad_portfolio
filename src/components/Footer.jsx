import { socials } from "../data/socials.js";
import { Sketch } from "./Sketch.jsx";

/* Footer: name, social links, and copyright. */
export function Footer({ L }) {
  return (
    <footer className="band dark footer">
      <Sketch scene="footer" />
      <div className="wrap">
        <p className="foot-name">{L.footerName}</p>
        <p className="foot-role">{L.heroSub}</p>
        <div className="socials" dir="ltr">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"><s.Icon size={20} /> {s.label}</a>
          ))}
        </div>
        <p className="copy" dir="ltr">{L.copy}</p>
      </div>
    </footer>
  );
}
