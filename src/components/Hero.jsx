import { MapPin, Download, ArrowDown } from "lucide-react";
import { ChromeRing } from "./ChromeRing.jsx";
import { Sketch } from "./Sketch.jsx";
import profileImg from "../assets/profile.jpeg";
import cvFile from "../assets/files/Mohamed_Emad_Flutter_Developer.pdf";

/* Width / height of the portrait capsule; the chrome ring needs the same number. */
const PORTRAIT_ASPECT = 0.64;

/* Landing section: name and CTAs beside the portrait and its orbiting chrome ring. */
export function Hero({ L, onContact }) {
  return (
    <section id="hero" className="hero">
      <Sketch scene="hero" />
      <div className="hero-copy">
        <p className="hero-role">{L.heroSub}</p>
        <h1>{L.heroTitle.split(" ").map((w, i) => <span key={i}>{w} </span>)}</h1>
        <p className="hero-loc"><MapPin size={18} /> {L.heroLoc}</p>
        <div className="hero-cta">
          <a className="btn solid" href="#contact" onClick={e => { e.preventDefault(); onContact(); }}>
            {L.ctaContact} <ArrowDown size={18} />
          </a>
          <a className="btn" href={cvFile} download="Mohamed_Emad_Flutter_Developer.pdf">
            <Download size={18} /> {L.ctaCV}
          </a>
        </div>
      </div>
      <div className="portrait" style={{ aspectRatio: PORTRAIT_ASPECT }}>
        <img src={profileImg} alt={L.heroTitle} />
        <ChromeRing aspect={PORTRAIT_ASPECT} />
      </div>
    </section>
  );
}
