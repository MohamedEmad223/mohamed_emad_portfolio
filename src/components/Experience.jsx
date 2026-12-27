import { MapPin } from "lucide-react";
import { Section, STitle } from "./ui.jsx";

/* Work history as full-width rows; the first (current) entry is the large one. */
export function Experience({ L }) {
  return (
    <Section id="experience" className="light">
      <STitle>{L.expTitle}</STitle>
      <ol className="jobs">
        {L.experiences.map((exp, i) => (
          <li key={i} className={i === 0 ? "job now" : "job"}>
            <p className="job-date">{exp.date}</p>
            <div>
              <h3>{exp.company}</h3>
              <p className="job-role">{exp.title}</p>
            </div>
            <div className="job-info">
              {exp.desc && <p>{exp.desc}</p>}
              {exp.loc && <p className="job-loc"><MapPin size={14} /> {exp.loc}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
