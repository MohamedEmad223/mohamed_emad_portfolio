import { useState, useEffect } from "react";
import { P } from "./theme.js";
import { WHATSAPP_NUMBER } from "./config.js";
import { t, sectionIds } from "./data/content.js";
import { Nav } from "./components/Nav.jsx";
import { Hero } from "./components/Hero.jsx";
import { About } from "./components/About.jsx";
import { Experience } from "./components/Experience.jsx";
import { Projects } from "./components/Projects.jsx";
import { StoreApps } from "./components/StoreApps.jsx";
import { Skills } from "./components/Skills.jsx";
import { Contact } from "./components/Contact.jsx";
import { Footer } from "./components/Footer.jsx";
import { ScrollToTop } from "./components/ScrollToTop.jsx";

/* Palette tokens as CSS variables for index.css. */
const THEME_VARS = Object.fromEntries(Object.entries(P).map(([k, v]) => [`--${k}`, v]));

export default function Portfolio() {
  const [lang, setLang] = useState("en");
  const [activeNav, setActiveNav] = useState("hero");
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  const L = t[lang];
  const isAr = lang === "ar";

  const onFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(d => ({ ...d, [name]: value }));
  };

  const sendWhatsApp = (e) => {
    e.preventDefault();
    const text = L.form.msg(formData.name, formData.email, formData.phone);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t[lang].dir;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 700);
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const s = document.getElementById(sectionIds[i]);
        if (s && s.getBoundingClientRect().top <= 160) { setActiveNav(sectionIds[i]); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView(); };
  const toggleLang = () => setLang(l => l === "ar" ? "en" : "ar");

  return (
    <div className="page" style={THEME_VARS} dir={L.dir}>
      <Nav
        L={L}
        isAr={isAr}
        activeNav={activeNav}
        onNav={go}
        onToggleLang={toggleLang}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      <main>
        <Hero L={L} onContact={() => go("contact")} />
        <About L={L} />
        <Experience L={L} />
        <StoreApps L={L} />
        <Projects L={L} />
        <Skills L={L} />
        <Contact L={L} formData={formData} onFormChange={onFormChange} onSubmit={sendWhatsApp} />
      </main>
      <Footer L={L} />
      <ScrollToTop show={showTop && !menuOpen} label={L.ui.top} />
    </div>
  );
}
