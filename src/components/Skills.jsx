import { useState } from "react";
import { Code2, Database, Layers, Wrench } from "lucide-react";
import { skillGroups } from "../data/content.js";
import { Section, STitle } from "./ui.jsx";

/* Maps a skill group's `icon` key to its lucide icon. */
const SKILL_ICONS = { code: Code2, db: Database, arch: Layers, other: Wrench };

/* Skills as a phone pulled apart into layers: each group owns one layer, and
 * pointing at a group lifts its layer out of the stack. */
export function Skills({ L }) {
  const [active, setActive] = useState(0);
  return (
    <Section id="skills">
      <STitle>{L.skillsTitle}</STitle>
      <div className="skills">
        <div className="stack" aria-hidden="true">
          {skillGroups.map((g, i) => {
            const Icon = SKILL_ICONS[g.icon];
            return (
              <div key={g.icon} className={i === active ? "plate on" : "plate"} style={{ "--z": skillGroups.length - 1 - i }}>
                <Icon size={64} strokeWidth={1.25} />
              </div>
            );
          })}
        </div>
        <div className="groups" dir="ltr">
          {skillGroups.map((g, i) => (
            <button
              key={g.icon}
              className="group"
              aria-pressed={i === active}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="group-title">{g.title}</span>
              <span className="group-items">{g.items.map(s => <span key={s}>{s}</span>)}</span>
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
}
