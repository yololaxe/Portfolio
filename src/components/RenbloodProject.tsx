"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { KineticTitle, TiltPrint } from "./PrintMotion";
import { useLanguage } from "./LanguageProvider";
import { chapters, milestones, team, testers } from "@/content/renblood";
import source from "@/content/renblood-source.json";
import styles from "./RenbloodProject.module.css";

const pageTitles = ["Vision, technologies et équipe", "Origines du royaume", "Structuration du projet", "Carte, lore et premiers plugins", "Application et préparation", "Modpack · janvier 2024", "Modpack · février–mars 2024", "Release et équilibrage", "Personnages et saisons", "215 crafts et lancement", "Premier correctif", "Initialisation et version 0.3.1", "Temps, XP et saisons", "Architecture et site React", "Talents et PlayersAdmin", "Traits et séparation frontend/backend", "Interface joueur et MoneyReport", "Préproduction et mods dédiés", "PNJ et objectifs de quêtes", "Backend et authentification", "Journal, marchés et PNJ", "Automatisation et écosystème", "Dernières évolutions · septembre 2026"];
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function RenbloodProject({ personal = false }: { personal?: boolean }) {
  const { lang } = useLanguage();
  const fr = lang === "fr";
  const reduced = useReducedMotion();
  const [query, setQuery] = useState("");
  const [expandAll, setExpandAll] = useState(false);
  const ordered = (personal ? ["vision", "monde", "interfaces", "systemes", "architecture", "methode"] : ["vision", "architecture", "interfaces", "systemes", "methode", "monde"]).map(id => chapters.find(chapter => chapter.id === id)!);
  const results = source.filter(page => normalize(page.text + pageTitles[page.page - 1]).includes(normalize(query)));
  const other = personal ? "/pro/realisations/renblood-ecosystem" : "/hobbies/renblood";
  return <article id="top" className={`${styles.project} ${personal ? styles.personal : ""}`}>
    <header className={styles.hero}>
      <div className={styles.heroContent}>
        <Link className={styles.breadcrumb} href={personal ? "/hobbies/projets" : "/pro/realisations"}>← {fr ? personal ? "Projets personnels" : "Réalisations" : personal ? "Personal projects" : "Selected work"}</Link>
        <nav className={styles.viewSwitch} aria-label={fr ? "Choisir une lecture de Renblood" : "Choose a Renblood perspective"}>
          <Link className={personal ? styles.activeView : ""} href="/hobbies/renblood"><span>01</span>{fr ? "Univers & communauté" : "World & community"}</Link>
          <Link className={!personal ? styles.activeView : ""} href="/pro/realisations/renblood-ecosystem"><span>02</span>{fr ? "Architecture & développement" : "Architecture & development"}</Link>
        </nav>
        <p className={styles.eyebrow}>{fr ? personal ? "Un monde collectif · Depuis 2021" : "Étude de projet · Développement & game design" : personal ? "A shared world · Since 2021" : "Case study · Development & game design"}</p>
        <KineticTitle lines={personal ? ["RENBLOOD."] : fr ? ["UN MONDE.", "CONNECTÉ."] : ["A WORLD.", "CONNECTED."]} />
        <p className={styles.heroIntro}>{fr ? personal ? "D’une aventure entre amis à un univers médiéval-fantastique : construire, incarner un personnage et écrire la suite ensemble." : "Relier Minecraft, une application web et des systèmes de jeu sur mesure pour donner vie à un serveur semi-RP." : personal ? "From an adventure with friends to a medieval-fantasy world: build, play a character and write the next chapter together." : "Connecting Minecraft, a web application and custom gameplay systems to bring a semi-roleplay server to life."}</p>
        <a className={styles.heroLink} href="#vision">{fr ? personal ? "Entrer dans le royaume" : "Voir mon rôle dans le projet" : personal ? "Enter the kingdom" : "See my role in the project"} <span>↓</span></a>
      </div>
      <TiltPrint className={styles.heroVisual}><Image src="/renblood/village.webp" alt={fr ? "Le village de Renblood, entre toits de bois et feuillage rouge" : "Renblood village, with wooden rooftops and red foliage"} fill priority sizes={personal ? "100vw" : "(max-width:800px) 100vw, 45vw"} className={styles.heroImage} /><span className={styles.imageCaption}>RENBLOOD / {fr ? "Le monde prend forme." : "A world taking shape."}</span></TiltPrint>
    </header>

    <nav className={styles.contents} aria-label={fr ? "Sommaire du projet" : "Project contents"}>
      <a href="#vision">01 / {fr ? "Projet" : "Project"}</a><a href={personal ? "#monde" : "#architecture"}>02 / {personal ? (fr ? "Univers" : "World") : "Architecture"}</a><a href="#histoire">03 / {fr ? "Histoire" : "History"}</a><a href="#equipe">04 / {fr ? "Collectif" : "Team"}</a><a href="#archives">05 / Archives</a>
    </nav>
    <div className={styles.facts}>
      <div><strong>2021—2026</strong><span>{fr ? "Une histoire en développement" : "An evolving story"}</span></div>
      <div><strong>{personal ? "16" : "1.20.1"}</strong><span>{fr ? personal ? "Joueurs à la première ouverture" : "Version Minecraft de référence" : personal ? "Players on the first opening" : "Reference Minecraft version"}</span></div>
      <div><strong>{personal ? "215" : "Web + Java"}</strong><span>{fr ? personal ? "Crafts ajoutés en mars 2024" : "API, interfaces et mods dédiés" : personal ? "Recipes added in March 2024" : "API, interfaces and dedicated mods"}</span></div>
    </div>

    <div className={styles.reading}>
      {ordered.map((chapter, index) => <motion.section initial={false} whileInView={reduced ? undefined : { opacity: [0.6,1], y: [20,0] }} viewport={{ once:true, amount:0.1 }} transition={{ duration:0.55 }} id={chapter.id} key={chapter.id} className={styles.chapter}>
        <div className={styles.chapterLabel}><span>{String(index + 1).padStart(2, "0")}</span><p>{fr ? chapter.id === "vision" ? personal ? "L’aventure" : "Contexte & rôle" : chapter.id === "architecture" ? "Conception technique" : chapter.id === "monde" ? "World building" : chapter.id === "interfaces" ? "Expérience joueur" : chapter.id === "systemes" ? "Systèmes de jeu" : "Méthode & apprentissages" : chapter.id === "vision" ? "Context & role" : chapter.id === "architecture" ? "Technical design" : chapter.id === "monde" ? "World building" : chapter.id === "interfaces" ? "Player experience" : chapter.id === "systemes" ? "Gameplay systems" : "Method & learning"}</p></div>
        <div className={styles.chapterBody}>
          <h2>{fr ? chapter.title : chapter.enTitle}</h2>
          {(fr ? chapter.body : chapter.enBody).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {chapter.id === "architecture" && <figure className={styles.architecture}>
            <figcaption>{fr ? "Les composants de l’écosystème" : "Ecosystem components"}</figcaption>
            <div className={styles.clients}><span>Minecraft <small>Java · Forge 1.20.1</small></span><span>Renblood Website <small>React · Vite · Tailwind</small></span></div>
            <div className={styles.connector} aria-hidden="true">↓ ↑</div>
            <div className={styles.api}>Renblood BackEnd <small>Python · Django · API REST</small></div>
            <div className={styles.connector} aria-hidden="true">↓ ↑</div>
            <div className={styles.database}>{fr ? "Données partagées" : "Shared data"}<small>{fr ? "Personnages · Talents · PNJ · Quêtes · Marchés" : "Characters · Talents · NPCs · Quests · Markets"}</small></div>
            <p>{fr ? "MongoDB dans la synthèse ; PostgreSQL dans la chronologie. Application Flutter en pause." : "MongoDB in the overview; PostgreSQL in the chronology. Flutter application on hold."}</p>
          </figure>}
          {chapter.id === "monde" && <figure className={styles.worldImage}><Image src="/renblood/village.webp" alt={fr ? "Les constructions du village de Renblood" : "Buildings in Renblood village"} width={2560} height={1369} sizes="(max-width: 800px) 100vw, 850px" /><figcaption>{fr ? "Un décor construit pour accueillir les histoires des joueurs." : "A setting built for players’ stories."}</figcaption></figure>}
        </div>
      </motion.section>)}
    </div>

    <section id="histoire" className={styles.history}>
      <div className={styles.sectionHead}><p className={styles.eyebrow}>{fr ? "Le temps long du projet" : "A project built over time"}</p><h2>{fr ? "D’un serveur entre amis\nà un écosystème." : "From a server for friends\nto an ecosystem."}</h2></div>
      <div className={styles.timeline}>{milestones.map(([year, title, enTitle, versions, body, enBody]) => <div key={year} className={styles.milestone}><strong>{year}</strong><div><span>{versions}</span><h3>{fr ? title : enTitle}</h3><p>{fr ? body : enBody}</p></div></div>)}</div>
      <aside className={styles.sourceNote}>{fr ? "Repères de lecture — La synthèse annonce une version actuelle 2.0.18 et cite V1.0.1 à V1.3.2 ; le journal détaillé utilise V0.0.1 à V0.8.1. Ces numérotations sont conservées telles que documentées. Les fonctionnalités prévues ou en cours ne sont pas assimilées à des fonctionnalités livrées." : "Reading note — The overview lists current version 2.0.18 and mentions V1.0.1 to V1.3.2, while the detailed chronology uses V0.0.1 to V0.8.1. These labels are preserved as documented. Planned or ongoing features are not treated as shipped features."}</aside>
    </section>

    <section id="equipe" className={styles.team}>
      <div className={styles.sectionHead}><p className={styles.eyebrow}>{fr ? "Les personnes derrière le royaume" : "The people behind the kingdom"}</p><h2>{fr ? "Une aventure collective." : "A collective adventure."}</h2><p>{fr ? "Développer, imaginer, bâtir et tester. Les rôles et périodes ci-dessous sont ceux du dossier Renblood ; une flèche indique une participation toujours en cours dans ce document." : "Develop, imagine, build and test. Roles and dates are taken from the Renblood document; an arrow indicates participation ongoing in that document."}</p></div>
      <div className={styles.teamList}>{team.map(([name, role, dates, enRole]) => <div key={name}><h3>{name}</h3><span>{!fr && enRole ? enRole : role}</span><time>{dates}</time></div>)}</div>
      <div className={styles.credits}><h3>{fr ? "Merci aux testeurs de l’alpha V1.0.0" : "Thanks to the V1.0.0 alpha testers"}</h3><p>{testers}.</p></div>
    </section>

    <section id="archives" className={styles.archive}>
      <div className={styles.sectionHead}><p className={styles.eyebrow}>{fr ? "Le dossier, sans raccourci" : "The complete record"}</p><h2>{fr ? "Toutes les traces du projet." : "Every detail of the project."}</h2><p>{fr ? "Retrouvez les 23 pages intégrales du document : versions exactes des mods, correctifs, équilibrages individuels, liens d’archives et crédits. La transcription conserve le texte source en français, y compris ses répétitions et annotations ; le PDF fait référence pour la mise en forme." : "Read all 23 pages: exact mod versions, fixes, individual balancing changes, archive links and credits. The transcript preserves the original French text, including repetitions and annotations; refer to the PDF for its original formatting."}</p></div>
      <div className={styles.archiveTools}><a href="/renblood/Renblood.pdf" target="_blank" rel="noreferrer">{fr ? "Ouvrir le dossier PDF" : "Open the PDF document"} ↗</a><a href="/renblood/Renblood.pdf" download>{fr ? "Télécharger" : "Download"} ↓</a><button onClick={() => setExpandAll(!expandAll)}>{expandAll ? (fr ? "Tout replier" : "Collapse all") : (fr ? "Tout déplier" : "Expand all")}</button></div>
      <label className={styles.search}>{fr ? "Rechercher dans le document" : "Search the document"}<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={fr ? "Ex. : MedievalCoins, 0.3.1, métiers…" : "E.g. MedievalCoins, 0.3.1…"} /></label>
      <p className={styles.resultCount} role="status">{results.length} / 23 {fr ? "pages" : "pages"}</p>
      <div className={styles.archivePages}>{results.map(page => <details key={`${page.page}-${expandAll}-${!!query}`} open={expandAll || !!query}><summary><span>{String(page.page).padStart(2, "0")}</span><span lang="fr">{pageTitles[page.page - 1]}</span><span className={styles.plus} aria-hidden="true">+</span></summary><div className={styles.sourceText} lang="fr">{page.text}</div><a className={styles.pdfPage} href={`/renblood/Renblood.pdf#page=${page.page}`} target="_blank" rel="noreferrer">{fr ? "Voir cette page dans le PDF" : "View this page in the PDF"} ↗</a></details>)}</div>
      {results.length === 0 && <p>{fr ? "Aucun résultat. Essayez un nom de mod ou un numéro de version." : "No results. Try a mod name or a version number."}</p>}
    </section>

    <footer className={styles.footer}><p className={styles.eyebrow}>{fr ? "La suite s’écrit ensemble" : "The next chapter is a shared one"}</p><h2>{fr ? personal ? "Entrer dans l’univers." : "Parlons de ce que l’on\npeut construire." : personal ? "Step into the world." : "Let’s talk about what\nwe can build."}</h2><div className={styles.footerLinks}>{personal ? <><a href="https://discord.gg/r4snzyZg2b" target="_blank" rel="noreferrer">Discord ↗</a><a href="https://renblood-website.web.app/home" target="_blank" rel="noreferrer">{fr ? "Site Renblood" : "Renblood website"} ↗</a></> : <Link href="/contact">{fr ? "Me contacter" : "Contact me"} ↗</Link>}<Link href={other}>{fr ? personal ? "Lire l’étude technique" : "Explorer l’univers personnel" : personal ? "Read the technical case study" : "Explore the personal story"} →</Link></div><p className={styles.footerSource}>{fr ? "Source : dossier Renblood, 23 pages. Dernière évolution datée dans le document : 7 septembre 2026." : "Source: Renblood document, 23 pages. Latest dated update in the document: 7 September 2026."}</p></footer>
  </article>;
}
