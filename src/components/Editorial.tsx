"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useState, type CSSProperties, type ReactNode } from "react";
import { useLanguage } from "./LanguageProvider";
import styles from "./Editorial.module.css";

export { styles };

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={reduced ? undefined : { opacity: [0.65, 1], y: [22, 0] }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.6 }}>{children}</motion.div>;
}

function ElasticRule() {
  const reduced = useReducedMotion();
  const point = useMotionValue(500);
  const pull = useMotionValue(0);
  const spring = useSpring(pull, { stiffness: 220, damping: 12, mass: 0.7 });
  const path = useTransform(() => `M 0 50 Q ${point.get()} ${50 + spring.get()} 1000 50`);
  return <div className={styles.elastic} aria-hidden="true" onPointerMove={event => {
    if (reduced || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    point.set((event.clientX - rect.left) / rect.width * 1000);
    pull.set((event.clientY - rect.top - 50) * 1.5);
  }} onPointerLeave={() => pull.set(0)}>
    <svg viewBox="0 0 1000 100" preserveAspectRatio="none"><motion.path d={path} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" /></svg>
  </div>;
}

export function EditorialHero({ personal = false }: { personal?: boolean }) {
  const { lang } = useLanguage();
  const fr = lang === "fr";
  const reduced = useReducedMotion();
  const [edition, setEdition] = useState(0);
  const words = personal ? ["YOLO", "LAXE."] : ["ALBAN", "MORAGNY."];
  return <section className={styles.hero}>
    <div className={styles.eyebrow}><span>{personal ? (fr ? "02 / Le terrain de jeu" : "02 / The playground") : (fr ? "01 / Le portfolio" : "01 / The portfolio")}</span><span>Montpellier, FR</span></div>
    <div className={styles.poster}>
      <h1 className={`${styles.title} ${personal ? styles.personalTitle : ""}`} aria-label={personal ? "Yololaxe" : "Alban Moragny"} key={edition}>
        {words.map((word, row) => <span className={styles.word} key={word} aria-hidden="true">{[...word].map((letter, index) => <motion.span className={styles.letter} key={index}
          style={{ "--letter-delay": `${row * 130 + index * 35}ms` } as CSSProperties}
          whileHover={reduced ? undefined : { y: -14, rotate: index % 2 ? 5 : -5, scaleY: 1.08 }}
          transition={{ type: "spring", stiffness: 450, damping: 13 }}>{letter}</motion.span>)}</span>)}
      </h1>
      <div className={styles.marginNote}>
        <div className={styles.portrait}><Image src={personal ? "/avatar.png" : "/alban.jpg"} alt={personal ? "Avatar de Yololaxe" : "Alban Moragny"} width={148} height={172} priority /><span>{personal ? (fr ? "Mon autre moi." : "My other self.") : (fr ? "Oui, c’est moi." : "Yep, that’s me.")}</span></div>
        <button className={styles.play} onClick={() => setEdition(value => value + 1)} aria-label={fr ? "Rejouer l’animation du titre" : "Replay the title animation"}><span className={styles.asterisk} aria-hidden="true">✳</span><span>{fr ? "Encore ?" : "Again?"} ↺</span></button>
      </div>
    </div>
    <ElasticRule />
    <div className={styles.heroBottom}>
      <p>{personal ? (fr ? <>Du code, des jeux.<br />Et beaucoup d’histoires.</> : <>Code, games.<br />And plenty of stories.</>) : (fr ? <>Développeur fullstack.<br />Un faible pour le backend & la data.</> : <>Fullstack developer.<br />A soft spot for backend & data.</>)}</p>
      <div className={styles.heroLinks}><a href={personal ? "#univers" : "#projets"}>{fr ? personal ? "Explorer mon univers" : "Quelques projets" : personal ? "Explore my world" : "Selected work"} <span aria-hidden="true">↓</span></a><a href={personal ? "https://www.twitch.tv/yololaxe" : "/cv.pdf"} target={personal ? "_blank" : undefined} rel={personal ? "noreferrer" : undefined} download={!personal || undefined}>{personal ? "Twitch ↗" : fr ? "Mon CV ↗" : "My CV ↗"}</a></div>
    </div>
  </section>;
}

export function EditorialFooter({ personal = false }: { personal?: boolean }) {
  const { lang } = useLanguage();
  const fr = lang === "fr";
  return <footer className={styles.footer}>
    <span className={styles.kicker}>{fr ? "La suite s’écrit ensemble." : "Let’s see what comes next."}</span>
    <Link className={styles.footerCta} href="/contact">{fr ? "On en parle ?" : "Let’s talk."}<span aria-hidden="true">↗</span></Link>
    <div className={styles.footerBottom}><span>© {new Date().getFullYear()} {personal ? "Yololaxe / Alban Moragny" : "Alban Moragny"}</span><Link href={personal ? "/pro" : "/hobbies"}>{fr ? personal ? "Côté professionnel" : "Et en dehors du travail ?" : personal ? "Professional side" : "Outside of work?"} ↗</Link><a href="#top">{fr ? "Tout en haut" : "Back to top"} ↑</a></div>
  </footer>;
}
