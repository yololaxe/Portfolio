"use client";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { EditorialFooter, Reveal } from "@/components/Editorial";
import { PrintHeading } from "@/components/PrintMotion";
import styles from "@/components/PrintPages.module.css";
const projects = [
  { id:"renblood",title:"Renblood",year:"2021—2026",image:"/projet-image/renblood.png",tags:"Game design · Java · Web · World building" },
  { id:"evonia",title:"Evonia",year:"2015—2022",image:"/projet-image/Evonia.jpg",tags:"Forge · Spigot · Infrastructure" },
  { id:"delta",title:"Delta",year:"2014—2020",image:"/projet-image/Delta.png",tags:"Administration · Game design · Lore" },
  { id:"jo",title:"Jeux Olympiques Minecraft",year:"2019—2025",image:"/projet-image/JO.png",tags:"Level design · Spigot · Événements" },
] as const;
export default function ProjetsPage() {
  const { lang,t } = useLanguage();
  const fr = lang === "fr";
  return <div id="top" className={styles.page}><div className={styles.wrap}>
    <PrintHeading number="02.1" lines={fr ? ["LE CARNET", "DE JEU."] : ["THE PLAY", "NOTEBOOK."]} intro={fr ? "Des serveurs devenus des mondes. Des idées devenues des rendez-vous. Ouvre une page pour lire son histoire." : "Servers that became worlds. Ideas that brought people together. Open a page to read its story."}><span>2014 — 2026</span></PrintHeading>
    <section className={styles.archiveList} aria-label={fr ? "Archives des projets" : "Project archive"}>{projects.map((project,index) => <details className={styles.archive} key={project.id}><summary><span>0{index+1}</span><div className={styles.archiveThumb}><Image src={project.image} alt="" fill sizes="150px" /></div><div><small>{project.year}</small><h2>{project.id === "jo" && !fr ? "Minecraft Olympics" : project.title}</h2><p>{t.hobbiesProjects.projects[project.id].shortDesc}</p></div><span className={styles.plus} aria-hidden="true">+</span></summary><div className={styles.archiveBody}><strong>{t.hobbiesProjects.projects[project.id].role}</strong><p>{t.hobbiesProjects.projects[project.id].longDesc}</p><div className={styles.links}>{project.id === "renblood" && <><Link href="/hobbies/renblood">{fr ? "Le dossier Renblood" : "The Renblood story"} ↗</Link><a href="https://www.youtube.com/watch?v=jLFNzAMJ5DE" target="_blank" rel="noreferrer">{fr ? "Le teaser" : "The teaser"} ↗</a><a href="https://renblood-website.web.app/home" target="_blank" rel="noreferrer">{fr ? "Le site" : "The website"} ↗</a></>}</div><p className={styles.meta} style={{marginTop:25}}>{project.tags}</p></div></details>)}</section>
    <Reveal className={styles.section}><h2>{fr ? "Sur la ligne de départ." : "On the starting line."}</h2>{Object.values(t.hobbiesProjects.competitions).map(comp => <article key={comp.title} className={styles.score}><h3>{comp.title}</h3><strong>{comp.result}</strong><p>{comp.desc}</p></article>)}</Reveal>
    <Reveal className={styles.section}><h2>{fr ? "Et entre deux parties…" : "Between games…"}</h2><div className={styles.notes}>{Object.values(t.hobbiesProjects.engagements).map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div></Reveal>
  </div><EditorialFooter personal /></div>;
}
