"use client";
import Link from "next/link";
import SpaceHeader from "@/components/SpaceHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { EditorialFooter, Reveal } from "@/components/Editorial";
import { PrintHeading } from "@/components/PrintMotion";
import styles from "@/components/PrintPages.module.css";
export default function Entreprise() {
  const {lang,t} = useLanguage();
  const fr = lang === "fr";
  const services = fr ? [
    ["01","Applications web","Un outil interne, une interface ou une application pour votre activité."],
    ["02","Backend & API","Relier vos services, structurer vos données et automatiser les tâches répétitives."],
    ["03","Data & IA","Préparer les données et intégrer des modèles adaptés à votre besoin."]
  ] : [
    ["01","Web applications","An internal tool, interface or application for your business."],
    ["02","Backend & APIs","Connecting services, structuring data and automating repetitive tasks."],
    ["03","Data & AI","Preparing data and integrating models for your use case."]
  ];
  return <><SpaceHeader /><div id="top" className={styles.page}><div className={styles.wrap}><PrintHeading number="01.3" lines={fr ? ["UNE IDÉE.", "ON LA FAIT ?"] : ["AN IDEA.", "LET’S BUILD."]} intro={fr ? "Je propose mes services en micro-entreprise pour créer ou faire évoluer vos outils numériques. On commence par votre besoin." : "I offer freelance services to create or improve your digital tools. We start with what you need."} /><div>{services.map(([number,title,desc]) => <Reveal key={number}><article className={styles.experience}><time>{number} / {fr ? "Savoir-faire" : "Expertise"}</time><div><h2>{title}</h2><p>{desc}</p></div></article></Reveal>)}</div><section className={styles.section}><h2>{fr ? "D’abord, on échange." : "First, a conversation."}</h2><div className={styles.notes}>{(fr ? [["Le besoin","Votre contexte, les utilisateurs et ce qui doit changer."],["Le périmètre","Une proposition, une estimation et un devis avant de commencer."],["La réalisation","Des échanges réguliers pour construire, tester et ajuster."]] : [["The need","Your context, users and what needs to change."],["The scope","A proposal, estimate and quote before we start."],["The work","Regular conversations to build, test and adjust."]]).map(([title,desc]) => <article key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div><div className={styles.links}><Link href="/contact">{t.entreprise.cta.button} ↗</Link><Link href="/pro/realisations">{fr ? "Voir les réalisations" : "See the work"} ↗</Link></div></section></div><EditorialFooter /></div></>;
}
