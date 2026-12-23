"use client";

import { useEffect, useRef, createContext, useContext, useState } from "react";
import { ArrowUpRight, Menu, Moon, Pause, Play, Sun, X } from "lucide-react";
import { useSelectedLayoutSegment } from "next/navigation";
import Link from "next/link";
import { copy } from "./portfolio";

const sections = ["about", "projects", "experience", "skills", "travel", "blog"] as const;
type Language = keyof typeof copy;
const Preferences = createContext<{ lang: Language; paused: boolean }>({ lang: "en", paused: false });

export function usePortfolio() {
  const { lang, paused } = useContext(Preferences);
  return { lang, t: copy[lang], tr: lang === "tr", paused };
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const [light, setLight] = useState(false);
  const t = copy[lang];
  const segment = useSelectedLayoutSegment();
  const [menu, setMenu] = useState(false);
  const [paused, setPaused] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const tr = lang === "tr";

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (localStorage.getItem("language") === "tr") setLang("tr");
      setPaused(localStorage.getItem("motion") === "paused");
      setLight(localStorage.getItem("theme") === "light");
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [lang, light]);

  return (
    <div className="shell" data-motion={paused ? "paused" : "auto"}>
      <header onKeyDown={event => {
        if (event.key === "Escape" && menu) {
          setMenu(false);
          toggle.current?.focus();
        }
      }} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
      }}>
        <Link onClick={() => setMenu(false)} className="logo" href="/" aria-label="Emre Akbaş">EA<span>_</span></Link>
        <div className="tools">
          <button className="mode" aria-label={t.theme} onClick={() => {
            setLight(!light);
            localStorage.setItem("theme", light ? "dark" : "light");
          }}>
            {light ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <Link className="contact-link" href="/contact" onClick={() => setMenu(false)}
            aria-current={segment === "contact" ? "page" : undefined}>
            {t.contact} <ArrowUpRight size={17} />
          </Link>
          <button ref={toggle} className="mode menu-toggle" aria-controls="navigation"
            aria-label={tr ? "Menü" : "Menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav id="navigation" data-open={menu} aria-label={tr ? "Ana menü" : "Main navigation"}>
          {sections.map(key => (
            <Link key={key} href={`/${key}`} aria-current={segment === key ? "page" : undefined}
              onClick={() => setMenu(false)}>{t[key]}</Link>
          ))}
        </nav>
      </header>
      <Preferences.Provider value={{ lang, paused }}>{children}</Preferences.Provider>
      <footer>
        <span>© Emre Akbaş</span>
        <div className="preferences">
          <button className="mode motion-toggle" aria-label={paused
            ? (tr ? "Animasyonları oynat" : "Play animations")
            : (tr ? "Animasyonları duraklat" : "Pause animations")}
            onClick={() => {
              setPaused(!paused);
              localStorage.setItem("motion", paused ? "auto" : "paused");
            }}>
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <div className="languages">{(["en", "tr"] as const).map(key => (
            <button key={key} aria-pressed={key === lang} lang={key} onClick={() => {
              setLang(key);
              localStorage.setItem("language", key);
            }}>{key.toUpperCase()}</button>
          ))}</div>
        </div>
      </footer>
    </div>
  );
}
