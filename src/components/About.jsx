import { GraduationCap } from "lucide-react";
import { Section, STitle } from "./ui.jsx";

/* Bio set as one large statement whose words darken as they scroll into view. */
export function About({ L }) {
  return (
    <Section id="about" className="about">
      <STitle>{L.aboutTitle}</STitle>
      <p className="statement">
        {L.aboutText.split(" ").map((w, i) => <span key={i}><span className="word">{w}</span> </span>)}
      </p>
      <p className="edu rise"><GraduationCap size={26} /> {L.edu}</p>
    </Section>
  );
}
