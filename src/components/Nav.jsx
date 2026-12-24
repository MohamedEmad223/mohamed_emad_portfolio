import { useEffect } from "react";
import { Globe, Menu, X } from "lucide-react";
import { sectionIds } from "../data/content.js";

/* Floating capsule navigation; below 1000px the links move to a full-screen menu. */
export function Nav({ L, isAr, activeNav, onNav, onToggleLang, menuOpen, setMenuOpen }) {
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    /* The menu button disappears on wide screens, so close the menu with it. */
    const wide = window.matchMedia("(min-width:1000px)");
    const onWide = () => { if (wide.matches) setMenuOpen(false); };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen, setMenuOpen]);

  const links = L.nav.map((label, i) => (
    <button
      key={sectionIds[i]}
      onClick={() => onNav(sectionIds[i])}
      aria-current={activeNav === sectionIds[i] ? "true" : undefined}
    >{label}</button>
  ));

  return (
    <nav className="nav">
      <div className="nav-bar">
        <button className="logo" dir="ltr" onClick={() => onNav("hero")}>ME<span>.dev</span></button>
        <div className="nav-links">{links}</div>
        <button className="lang" lang={isAr ? "en" : "ar"} onClick={onToggleLang}>
          <Globe size={16} />{isAr ? "EN" : "عربي"}
        </button>
        <button
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? L.ui.close : L.ui.menu}
          onClick={() => setMenuOpen(!menuOpen)}
        >{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      {menuOpen && <div className="menu">{links}</div>}
    </nav>
  );
}
