"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { EditorialHero, EditorialFooter, Reveal, styles } from "@/components/Editorial";

export default function HobbiesHome() {
  const { lang } = useLanguage();
  const fr = lang === "fr";
  const socials = [["Twitch", "https://www.twitch.tv/yololaxe"], ["YouTube", "https://www.youtube.com/@yololaxe"], ["Instagram", "https://www.instagram.com/yololaxe"], ["X / Twitter", "https://twitter.com/yololaxe"], ["Patreon", "https://www.patreon.com/yololaxe"]];
  return <div id="top" className={`${styles.page} ${styles.personal}`}>
    <EditorialHero personal />
    <div className={styles.content}>
      <section id="univers" aria-labelledby="world-title"><div className={styles.sectionHeading}><h2 id="world-title">{fr ? "Un monde à construire." : "A world to build."}</h2><span className={styles.sectionLabel}>{fr ? "Le projet qui m’accompagne" : "My ongoing project"} / 01</span></div>
        <Reveal><Link className={styles.feature} href="/hobbies/renblood"><div className={styles.featureImage}><Image src="/renblood/village.webp" alt={fr ? "Un village de l’univers Minecraft Renblood" : "A village in the Minecraft world of Renblood"} fill sizes="(max-width: 1280px) 95vw, 1184px" /></div><div className={styles.featureCaption}><div><h3>Renblood<span className={styles.note}> ↗</span></h3><p>{fr ? "Un univers Minecraft semi-RP. Du lore, des quêtes, du code et des joueurs qui écrivent la suite." : "A semi-RP Minecraft world. Lore, quests, code and players writing what comes next."}</p></div><span aria-hidden="true">✳</span></div></Link></Reveal>
      </section>
      <Reveal className={styles.about}><div><span className={styles.kicker}>{fr ? "En dehors du portfolio" : "Beyond the portfolio"}</span><h2>{fr ? <>Ici, c’est<br />Yololaxe.</> : <>Over here,<br />I’m Yololaxe.</>}</h2></div><div className={styles.aboutCopy}><p>{fr ? "J’invente des mondes et je code les règles du jeu. Minecraft est devenu mon atelier : des serveurs, des mods, des histoires et une communauté avec qui les partager." : "I invent worlds and code the rules of the game. Minecraft became my workshop: servers, mods, stories and a community to share them with."}</p><p>{fr ? "Renblood, Evonia, Delta, des événements entre joueurs… Chaque projet a son histoire. Il y a aussi les compétitions, les streams et, loin de l’écran, l’escalade." : "Renblood, Evonia, Delta, player events… Each project has its own story. There are competitions, streams and, away from the screen, climbing too."}</p><div className={styles.textLinks}><Link href="/hobbies/projets">{fr ? "Les projets & les archives" : "Projects & archives"} ↗</Link><Link href="/pro">{fr ? "Le côté professionnel" : "My professional side"} ↗</Link></div></div></Reveal>
      <section aria-labelledby="social-title"><div className={styles.sectionHeading}><h2 id="social-title">{fr ? "On se retrouve là-bas." : "See you over there."}</h2><Link className={styles.sectionLabel} href="/hobbies/reseaux">{fr ? "Les actus" : "Latest updates"} ↗</Link></div><div className={styles.socials}>{socials.map(([name, href]) => <a key={name} href={href} target="_blank" rel="noreferrer">{name} ↗</a>)}</div></section>
    </div>
    <EditorialFooter personal />
  </div>;
}
