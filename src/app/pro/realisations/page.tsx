"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { EditorialFooter, Reveal } from "@/components/Editorial";
import { PrintHeading, TiltPrint } from "@/components/PrintMotion";
import styles from "@/components/PrintPages.module.css";
export default function RealisationsPage() {
  const { lang } = useLanguage();
  const fr = lang === "fr";
  const [filter, setFilter] = useState("all");
  const projects = [
    { slug:"metropole-pole-energie", title:fr ? "L’énergie, en clair." : "Energy, made clear.", category:"work", year:"2025—2026", type:fr ? "Outil métier / Métropole de Montpellier" : "Business tool / Montpellier Métropole", image:"/projet-mmm-images/Tableau de bord.png", desc:fr ? "Centraliser les factures et donner aux équipes Énergie une lecture claire de leurs données." : "Centralising invoices and giving the Energy team a clear view of its data.", tags:"Facturation · Business Objects · UX" },
    { slug:"mspr-wildlens", title:"WildLens", category:"study", year:"2025", type:fr ? "Projet scolaire / IA & data" : "Academic project / AI & data", image:"/projet-MSPR2/Design Figma.png", desc:fr ? "Reconnaître des empreintes animales : une chaîne complète, de la donnée à l’application." : "Recognising animal footprints: a complete pipeline, from data to application.", tags:"Python · API · Docker · IA" },
    { slug:"2s-agency", title:"2S Agency", category:"work", year:"2024", type:fr ? "Stage / Application mobile" : "Internship / Mobile application", image:"/projet-2s-images/main.png", desc:fr ? "Prendre une commande, choisir une table et simplifier le service depuis une tablette." : "Taking orders, selecting tables and simplifying restaurant service from a tablet.", tags:"Flutter · Dart · Android · SCRUM" },
    { slug:"renblood-ecosystem", title:"Renblood", category:"personal", year:"2021—2026", type:fr ? "Projet personnel / Écosystème" : "Personal project / Ecosystem", image:"/renblood/village.webp", desc:fr ? "Faire communiquer un univers Minecraft, ses mods et son application web." : "Connecting a Minecraft world, its mods and its web application.", tags:"Django · React · Java Forge" },
  ];
  const visible = projects.filter(project => filter === "all" || project.category === filter);
  return <div id="top" className={styles.page}><div className={styles.wrap}>
    <PrintHeading number="01.1" lines={fr ? ["FAIT AVEC", "DU CODE."] : ["BUILT", "WITH CODE."]} intro={fr ? "Quatre projets, quatre contextes. Des outils métier, de la donnée et un monde à faire fonctionner." : "Four projects, four contexts. Business tools, data and a world to bring to life."}><span>{String(visible.length).padStart(2,"0")} {fr ? "projets à explorer" : "projects to explore"}</span></PrintHeading>
    <div className={styles.filters} aria-label={fr ? "Filtrer les réalisations" : "Filter projects"}>{[["all",fr ? "Tout voir" : "All"],["work",fr ? "Entreprise" : "Company"],["study",fr ? "Formation" : "Education"],["personal",fr ? "Personnel" : "Personal"]].map(([id,label]) => <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}</div>
    <p className="sr-only" role="status">{visible.length} {fr ? "projets affichés" : "projects shown"}</p>
    <div className={styles.gallery}>{visible.map(project => <article className={styles.print} key={project.slug}><Reveal><Link href={`/pro/realisations/${project.slug}`}><TiltPrint className={styles.printArt}><Image src={project.image} alt="" fill sizes="(max-width:600px) 90vw, 45vw" /></TiltPrint><div className={styles.printLabel}><span>{project.type}</span><span>{project.year}</span></div><h2>{project.title} ↗</h2><p>{project.desc}</p><small>{project.tags}</small></Link></Reveal></article>)}</div>
  </div><EditorialFooter /></div>;
}
