import { storePlatforms, storeLinks } from "../data/content.js";
import { GooglePlayBadge, AppStoreBadge } from "./icons.jsx";
import { Section, STitle } from "./ui.jsx";
import appOneImg from "../assets/app_one.png";
import appTwoImg from "../assets/app_two.png";
import eBrokersImg from "../assets/eBrokers.webp";
import shaghelaImg from "../assets/shaghela.webp";

/* Per-app look, index-coupled with L.storeApps. `field` is the panel color taken
 * from the app's own logo; `zoom` trims the white margin baked into some logos. */
const appLooks = [
  { src: appOneImg, field: "#34566c", zoom: 1 },
  { src: appTwoImg, field: "#1f5c2b", zoom: 1.32 },
  { src: eBrokersImg, field: "#163a5c", zoom: 1.4 },
  { src: shaghelaImg, field: "#1a5aa6", zoom: 1 },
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
              <h3 dir="ltr">{app.name}</h3>
              <p>{app.desc}</p>
              <div className="badges">
                {storePlatforms[i].includes("google") && <a href={storeLinks[i].google} target="_blank" rel="noopener noreferrer"><GooglePlayBadge /></a>}
                {storePlatforms[i].includes("apple") && <a href={storeLinks[i].apple} target="_blank" rel="noopener noreferrer"><AppStoreBadge /></a>}
              </div>
            </div>
            <div className="app-icon">
              <img src={appLooks[i].src} alt="" loading="lazy" style={{ transform: `scale(${appLooks[i].zoom})` }} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
