"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useState, type CSSProperties, type ReactNode } from "react";
import { useLanguage } from "./LanguageProvider";
import styles from "./PrintPages.module.css";

export function KineticTitle({ lines, className = "" }: { lines: string[]; className?: string }) {
  const reduced = useReducedMotion();
  return <h1 className={`${styles.title} ${className}`} aria-label={lines.join(" ")}>{lines.map((line, row) => <span key={line} className={styles.titleLine} aria-hidden="true">{[...line].map((char, index) => <motion.span key={index} style={{ "--delay": `${row * 100 + index * 25}ms` } as CSSProperties} whileHover={reduced ? undefined : { y: -8, rotate: index % 2 ? 4 : -4 }} transition={{ type: "spring", stiffness: 420, damping: 12 }}>{char === " " ? "\u00a0" : char}</motion.span>)}</span>)}</h1>;
}

export function TiltPrint({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(y, { stiffness: 180, damping: 20 });
  return <motion.div className={className} style={{ rotateX, rotateY, transformPerspective: 900 }} onPointerMove={event => {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(-(event.clientY - rect.top - rect.height / 2) / rect.height * 7);
    y.set((event.clientX - rect.left - rect.width / 2) / rect.width * 7);
  }} onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}

export function PrintHeading({ number, lines, intro, children }: { number: string; lines: string[]; intro: string; children?: ReactNode }) {
  const { lang } = useLanguage();
  const [replay, setReplay] = useState(0);
  return <header className={styles.heading}><div className={styles.meta}><span>{number} / Alban Moragny — Yololaxe</span><button onClick={() => setReplay(value => value + 1)} aria-label={lang === "fr" ? "Rejouer le titre" : "Replay title"}>↺ {lang === "fr" ? "Rejouer" : "Replay"}</button></div><KineticTitle key={replay} lines={lines} /><div className={styles.intro}><p>{intro}</p>{children}</div></header>;
}
