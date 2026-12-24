import { useEffect, useRef, useState } from "react";
import { ExternalLink, ShoppingBag, HeartPulse, Wallet, Brain, Globe, Dumbbell, Play, Pause } from "lucide-react";
import { projColors } from "../data/content.js";
import { useInView } from "../hooks/useInView.js";
import { Section, STitle } from "./ui.jsx";
import healVideo from "../assets/videos/heal_care.mp4";
import cottonVideo from "../assets/videos/cotton_cloud.mp4";
import spaceVideo from "../assets/videos/space.mp4";
import nourishVideo from "../assets/videos/Nourish.mp4";
import hackVideo from "../assets/videos/hack_talk.mp4";

/* `projTypes[i].icon` -> lucide icon for the "what I build" row. */
const TYPE_ICONS = { shop: ShoppingBag, health: HeartPulse, fin: Wallet, ai: Brain, info: Globe, wellness: Dumbbell };

/* Demo recording per project, index-coupled with L.projects; null = no preview.
 * `crop` is the app screen's area within the frame as fractions [x, y, w, h], for
 * recordings that also captured an emulator frame or the desktop around it. */
const projVideos = [
  { src: healVideo, crop: [0.056, 0.027, 0.885, 0.943] },
  null,
  { src: cottonVideo, crop: [0.688, 0.082, 0.198, 0.771] },
  { src: spaceVideo },
  { src: nourishVideo },
  { src: hackVideo },
];

const pct = (n) => `${n * 100}%`;
const cropStyle = ([x, y, w, h]) => ({
  width: pct(1 / w), height: pct(1 / h), left: pct(-x / w), top: pct(-y / h), objectFit: "fill",
});

/* Projects: pick a name, and its recording plays on the phone. */
export function Projects({ L }) {
  const [sel, setSel] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [stageRef, inView] = useInView(0.3);
  const videoRef = useRef(null);
  const video = projVideos[sel];
  const project = L.projects[sel];

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playing && inView) v.play().catch(() => {});
    else v.pause();
  }, [sel, playing, inView]);

  return (
    <Section id="projects" className="dark">
      <STitle>{L.projTitle}</STitle>

      <div className="showcase">
        <div className="proj-list">
          {L.projects.map((p, i) => (
            <button key={i} dir="ltr" aria-pressed={i === sel} onClick={() => setSel(i)} style={{ "--c": projColors[i] }}>
              {p.name}
            </button>
          ))}
        </div>

        <div className="stage" ref={stageRef} style={{ background: projColors[sel] }}>
          <div className="phone">
            <div className="screen">
              {video ? (
                <video
                  key={video.src}
                  ref={videoRef}
                  src={video.src}
                  aria-label={project.name}
                  muted
                  loop
                  playsInline
                  preload={inView ? "auto" : "none"}
                  style={video.crop && cropStyle(video.crop)}
                />
              ) : (
                <div className="no-video" style={{ color: projColors[sel] }}>
                  <Wallet size={72} strokeWidth={1.25} />
                  <span dir="ltr">{project.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="proj-info" aria-live="polite">
          <p>{project.desc}</p>
          {video && (
            <div className="proj-actions">
              <button className="btn" onClick={() => setPlaying(!playing)}>
                {playing ? <Pause size={18} /> : <Play size={18} />} {playing ? L.ui.pause : L.ui.play}
              </button>
              <a className="btn" href={video.src} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={18} /> {L.viewProj}
              </a>
            </div>
          )}
        </div>
      </div>

      <h3 className="types-title">{L.projTypesTitle}</h3>
      <ul className="types">
        {L.projTypes.map((tp) => {
          const Icon = TYPE_ICONS[tp.icon];
          return <li key={tp.icon}><Icon size={30} strokeWidth={1.5} /> {tp.name}</li>;
        })}
      </ul>
    </Section>
  );
}
