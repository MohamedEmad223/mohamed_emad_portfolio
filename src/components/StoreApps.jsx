import { storePlatforms, storeLinks } from "../data/content.js";
import { GooglePlayBadge, AppStoreBadge, ApkBadge } from "./icons.jsx";
import { Section, STitle } from "./ui.jsx";
import appOneImg from "../assets/app_one.png";
import appTwoImg from "../assets/app_two.png";
import eBrokersImg from "../assets/eBrokers.webp";
import shaghelaImg from "../assets/shaghela.webp";
import aqdiImg from "../assets/store/aqdi-icon.webp";
import mekafeImg from "../assets/store/mekafe-icon.webp";
import glowImg from "../assets/store/glow-icon.webp";
import glowProviderImg from "../assets/store/glow-provider-icon.webp";
import udownloadImg from "../assets/store/udownload-icon.webp";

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
  { src: appOneImg, field: "#34566c", zoom: 1, shots: shotsOf("revu") },
  { src: appTwoImg, field: "#1f5c2b", zoom: 1.32, shots: shotsOf("ghanem") },
  { src: eBrokersImg, field: "#163a5c", zoom: 1.4, shots: shotsOf("ebrokers") },
  { src: shaghelaImg, field: "#1a5aa6", zoom: 1, shots: shotsOf("shaghela") },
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
