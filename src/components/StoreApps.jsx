import { storePlatforms, storeLinks } from "../data/content.js";
import { GooglePlayBadge, AppStoreBadge, ApkBadge } from "./icons.jsx";
import { Section, STitle } from "./ui.jsx";
import aqdiImg from "../assets/store/aqdi-icon.webp";
import mekafeImg from "../assets/store/mekafe-icon.webp";
import glowImg from "../assets/store/glow-icon.webp";
import glowProviderImg from "../assets/store/glow-provider-icon.webp";
import udownloadImg from "../assets/store/udownload-icon.webp";
import pharmaProImg from "../assets/store/pharma-pro-icon.webp";
import mepLifeImg from "../assets/store/mep-life-icon.webp";

/* Screenshots live in assets/store as `<shots>-1.webp`, `-2`, `-3`; the first is the lead. */
const SHOTS = import.meta.glob("../assets/store/*-[123].webp", { eager: true, import: "default" });
const shotsOf = (name) => [1, 2, 3].map(n => SHOTS[`../assets/store/${name}-${n}.webp`]).filter(Boolean);

/* Per-app look, index-coupled with L.storeApps. `field` is the panel color taken
 * from the app's own logo; `zoom` trims the white margin baked into some logos. */
const appLooks = [
  { src: aqdiImg, field: "#0e5a3a", zoom: 1, shots: shotsOf("aqdi") },
  { src: mekafeImg, field: "#0b5158", zoom: 1.1, shots: shotsOf("mekafe") },
  { src: glowImg, field: "#6d3b14", zoom: 1.15, shots: shotsOf("glow") },
  { src: glowProviderImg, field: "#3a1d0a", zoom: 1.15, shots: shotsOf("glow-provider") },
  { src: udownloadImg, field: "#0b5d46", zoom: 1, shots: shotsOf("udownload") },
  { src: pharmaProImg, field: "#14386a", zoom: 1.2, shots: shotsOf("pharma-pro") },
  { src: mepLifeImg, field: "#7d1518", zoom: 1, shots: shotsOf("mep-life") },
];

/* Published apps as full-width panels that stack over each other while scrolling. */
export function StoreApps({ L }) {
  return (
    <Section id="store-apps">
      <STitle sub={L.storeSub}>{L.storeTitle}</STitle>
      <div className="apps">
        {L.storeApps.map((app, i) => (
          <article key={i} className="app" style={{ background: appLooks[i].field, "--i": i }}>
            <div className="app-copy">
              <div className="app-icon">
                <img src={appLooks[i].src} alt="" loading="lazy" style={{ transform: `scale(${appLooks[i].zoom})` }} />
              </div>
              <h3 dir="ltr">{app.name}</h3>
              <p>{app.desc}</p>
              <div className="badges">
                {storePlatforms[i].includes("google") && <a href={storeLinks[i].google} target="_blank" rel="noopener noreferrer"><GooglePlayBadge /></a>}
                {storePlatforms[i].includes("apple") && <a href={storeLinks[i].apple} target="_blank" rel="noopener noreferrer"><AppStoreBadge /></a>}
                {storePlatforms[i].includes("apk") && <a href={storeLinks[i].apk} target="_blank" rel="noopener noreferrer"><ApkBadge /></a>}
              </div>
            </div>
            <div className="shots" role="group" aria-label={`${L.ui.shots} ${app.name}`} tabIndex={0}>
              {appLooks[i].shots.map((src, n) => (
                <img key={src} src={src} alt={`${app.name} ${n + 1}`} width="540" height="1171" loading="lazy" />
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
