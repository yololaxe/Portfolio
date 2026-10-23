"use client";
import { useLanguage } from "@/components/LanguageProvider";
import SpaceHeader from "@/components/SpaceHeader";
import { EditorialFooter, Reveal } from "@/components/Editorial";
import { PrintHeading } from "@/components/PrintMotion";
import styles from "@/components/PrintPages.module.css";
export default function Experiences() {
  const {lang,t} = useLanguage();
  const fr = lang === "fr";
  return <><SpaceHeader /><div id="top" className={styles.page}><div className={styles.wrap}><PrintHeading number="01.2" lines={fr ? ["LE FIL", "DU PARCOURS."] : ["ALONG", "THE WAY."]} intro={fr ? "Les équipes, les projets et les formations qui ont construit ma façon de travailler." : "The teams, projects and studies that shaped the way I work."} />{Object.values(t.pro.timeline).map(item => <Reveal key={item.title}><article className={styles.experience}><time>{item.date}</time><div><h2>{item.title}</h2><h3>{item.org}</h3><p>{item.desc}</p></div></article></Reveal>)}</div><EditorialFooter /></div></>;
}
