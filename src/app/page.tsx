"use client";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { KineticTitle } from "@/components/PrintMotion";
import ProfileLinks from "@/components/ProfileLinks";
import styles from "@/components/PrintPages.module.css";
export default function Home() {
  const { lang, setLang } = useLanguage();
  const fr = lang === "fr";
  return <div className={styles.page}><div className={styles.cover}>
    <header className={styles.coverTop}><span>ALBAN MORAGNY / PORTFOLIO</span><div className={styles.languages} aria-label={fr ? "Langue" : "Language"}>{(["fr","en"] as const).map(value => <button key={value} aria-pressed={lang === value} onClick={() => setLang(value)}>{value.toUpperCase()}</button>)}</div></header>
    <div className={styles.coverTitle}>
      <KineticTitle key={lang} lines={fr ? ["UN MÊME MOI.", "DEUX UNIVERS."] : ["ONE PERSON.", "TWO WORLDS."]} />
      <p className={styles.coverCaption}>{fr ? "Le code comme point de départ. La curiosité pour le reste." : "Code is the starting point. Curiosity takes it from there."}</p>
      <div className={styles.coverProfiles}><ProfileLinks /></div>
    </div>
    <nav className={styles.doors} aria-label={fr ? "Choisir un univers" : "Choose a world"}><Link className={styles.door} href="/pro"><div><small>01 / ALBAN MORAGNY</small><h2>{fr ? "Côté travail." : "The work."}</h2><p>{fr ? "Fullstack, backend & data. Des idées aux applications." : "Fullstack, backend & data. From ideas to applications."}</p></div><span aria-hidden="true">↗</span></Link><Link className={styles.door} href="/hobbies"><div><small>02 / YOLOLAXE</small><h2>{fr ? "Côté passions." : "The playground."}</h2><p>{fr ? "Des jeux, des mondes, des histoires à plusieurs." : "Games, worlds and stories we build together."}</p></div><span aria-hidden="true">✳</span></Link></nav>
    <footer className={styles.coverFoot}><span>Montpellier, FR</span><Link href="/contact">{fr ? "Une idée ? On en parle." : "An idea? Let’s talk."} ↗</Link></footer>
  </div></div>;
}
