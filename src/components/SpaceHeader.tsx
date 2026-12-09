"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import ProfileLinks from "./ProfileLinks";

export default function SpaceHeader({ personal = false, live = false }: { personal?: boolean; live?: boolean }) {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const fr = lang === "fr";
  const items = personal
    ? [["/hobbies", fr ? "Présentation" : "Overview"], ["/hobbies/projets", fr ? "Projets" : "Projects"], ["/hobbies/renblood", "Renblood"], ["/hobbies/reseaux", fr ? "Réseaux" : "Socials"], ["/contact", "Contact"]]
    : [["/pro", fr ? "Présentation" : "Overview"], ["/pro/realisations", fr ? "Réalisations" : "Work"], ["/experiences", fr ? "Parcours" : "Background"], ["/entreprise", "Services"], ["/cv", "CV"], ["/contact", "Contact"]];
  return <header className={`space-header space-header-editorial ${personal ? "space-header-personal" : ""}`}>
    {live && <a className="space-live" href="https://www.twitch.tv/yololaxe" target="_blank" rel="noreferrer">● Yololaxe — {fr ? "En direct sur Twitch" : "Live on Twitch"} ↗</a>}
    <div className="space-header-inner">
      <Link className="space-brand" href={personal ? "/hobbies" : "/pro"}>{personal ? "Yololaxe" : "Alban Moragny"}<small>{fr ? personal ? "Univers personnel" : "Portfolio professionnel" : personal ? "Personal world" : "Professional portfolio"}</small></Link>
      <button className="space-menu" aria-expanded={open} aria-controls="space-navigation" onClick={() => setOpen(!open)}>{open ? (fr ? "Fermer" : "Close") : "Menu"} {open ? "×" : "+"}</button>
      <nav id="space-navigation" className={`space-nav ${open ? "is-open" : ""}`} aria-label={fr ? "Navigation principale" : "Main navigation"}>
        {items.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href || (href === "/pro/realisations" && pathname.startsWith(`${href}/`)) ? "page" : undefined}>{label}</Link>)}
        <Link className="space-exit" href="/" onClick={() => setOpen(false)}>↗ {fr ? "Quitter" : "Exit"}</Link>
        <ProfileLinks iconsOnly />
      </nav>
      <div className="space-language" aria-label={fr ? "Langue" : "Language"}>{(["fr", "en"] as const).map(value => <button key={value} aria-pressed={lang === value} onClick={() => setLang(value)}>{value.toUpperCase()}</button>)}</div>
    </div>
  </header>;
}
