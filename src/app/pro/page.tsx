"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { EditorialHero, EditorialFooter, Reveal, styles } from "@/components/Editorial";

export default function ProHome() {
  const { lang, t } = useLanguage();
  const fr = lang === "fr";
  const projects = [
    { title: fr ? "L’énergie, en clair." : "Energy, made clear.", desc: fr ? "Un outil de facturation et de pilotage pour le Pôle Énergie de la Métropole de Montpellier." : "A billing and monitoring tool for Montpellier’s Energy Department.", meta: "Montpellier Méditerranée Métropole / Fullstack", image: "/projet-mmm-images/Tableau de bord.png", href: "metropole-pole-energie" },
    { title: "WildLens", desc: fr ? "Reconnaître les empreintes animales. De la base de données au modèle d’IA et à l’application." : "Identifying animal footprints. From the database to the AI model and application.", meta: "MSPR / Python · Data · API · Docker", image: "/projet-MSPR2/Design Figma.png", href: "mspr-wildlens" },
    { title: "Renblood", desc: fr ? "Un monde Minecraft, mais aussi une API, un site et des mods qui le font vivre." : "A Minecraft world, and the API, website and mods that bring it to life.", meta: fr ? "Projet personnel / Django · React · Java Forge" : "Personal project / Django · React · Java Forge", image: "/renblood/village.webp", href: "renblood-ecosystem" },
    { title: fr ? "De la table à la cuisine." : "From table to kitchen.", desc: fr ? "Une application de prise de commande pour la restauration, développée en équipe chez 2S Agency." : "A restaurant ordering app, built as a team at 2S Agency.", meta: "2S Agency / Flutter · Android", image: "/projet-2s-images/main.png", href: "2s-agency" },
  ];
  const timeline = Object.values(t.pro.timeline);
  return <div id="top" className={styles.page}>
    <EditorialHero />
    <div className={styles.content}>
      <section id="projets" aria-labelledby="projects-title">
        <div className={styles.sectionHeading}><h2 id="projects-title">{fr ? "Quelques projets." : "Selected work."}</h2><span className={styles.sectionLabel}>{fr ? "Du besoin au code / 01—04" : "From idea to code / 01—04"}</span></div>
        {projects.map((project, index) => <Reveal key={project.href}><Link className={styles.project} href={`/pro/realisations/${project.href}`}><span className={styles.projectNumber}>0{index + 1}</span><div><h3>{project.title}</h3><p>{project.desc}</p><span className={styles.projectMeta}>{project.meta}</span></div><div className={styles.projectImage}><Image src={project.image} alt="" fill sizes="(max-width: 640px) 80vw, 210px" /></div><span className={styles.arrow} aria-hidden="true">↗</span></Link></Reveal>)}
        <Link className={styles.allProjects} href="/pro/realisations">{fr ? "Toutes les réalisations" : "All projects"} ↗</Link>
      </section>
      <Reveal className={styles.about}><div><span className={styles.kicker}>{fr ? "Derrière le clavier" : "Behind the keyboard"}</span><h2>{fr ? <>Moi, c’est Alban.</> : <>I’m Alban.</>}</h2></div><div className={styles.aboutCopy}><p>{fr ? "Je développe des applications web, des outils métier et des projets autour de la donnée. J’aime comprendre comment les choses fonctionnent, puis les construire." : "I build web applications, business tools and data projects. I like understanding how things work, then building them."}</p><p>{fr ? "Mon parcours passe par le fullstack, le backend et l’IA. Et quand je ferme un projet, j’en ouvre souvent un autre : un mod Minecraft, une mécanique de jeu ou un morceau de l’univers Renblood." : "My background spans fullstack, backend and AI. When I close one project, I often open another: a Minecraft mod, a game mechanic or another piece of Renblood."}</p><div className={styles.textLinks}><a href="https://github.com/yololaxe" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/alban-moragny-758714291/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:amoragny@gmail.com">Email ↗</a></div></div></Reveal>
      <section aria-labelledby="timeline-title"><div className={styles.sectionHeading}><h2 id="timeline-title">{fr ? "Le chemin parcouru." : "Along the way."}</h2><span className={styles.sectionLabel}>{fr ? "Expériences & formation" : "Experience & education"}</span></div><div className={styles.timeline}>{timeline.map(item => <details key={item.title}><summary><time>{item.date}</time><span><strong>{item.title}</strong><small>{item.org}</small></span><span aria-hidden="true">+</span></summary><p>{item.desc}</p></details>)}</div><div className={styles.detailsStrip}><span>{t.pro.additionalInfo.english} B2 · {t.pro.additionalInfo.spanish} B1</span><span>{t.pro.additionalInfo.climbing}</span><span>{t.pro.additionalInfo.driving}</span></div></section>
    </div>
    <EditorialFooter />
  </div>;
}
