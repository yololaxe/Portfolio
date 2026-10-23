"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLanguage } from "./LanguageProvider";
import { KineticTitle, TiltPrint } from "./PrintMotion";
import styles from "./CaseStudy.module.css";

export function CaseIntro({ kind }: { kind: "agency" | "energy" | "wild" }) {
  const { lang } = useLanguage();
  const fr = lang === "fr";
  const data = {
    agency:{ title:fr ? ["BON", "SERVICE."] : ["GOOD", "SERVICE."], label:"2S AGENCY / FLUTTER / 2024", text:fr ? "De la table à la cuisine, une application pour garder le fil de chaque commande." : "From table to kitchen, an app to keep track of every order.", image:"/projet-2s-images/main.png", alt:fr ? "Interface de prise de commande 2S Agency" : "2S Agency ordering interface", caption:fr ? "01. Choisir / 02. Commander / 03. Valider" : "01. Select / 02. Order / 03. Confirm" },
    energy:{ title:fr ? ["L’ÉNERGIE,", "EN CLAIR."] : ["ENERGY,", "MADE CLEAR."], label:"MONTPELLIER MÉDITERRANÉE MÉTROPOLE / 2025—2026", text:fr ? "Rassembler les factures, suivre les données et faciliter le travail du Pôle Énergie." : "Bringing invoices and data together to support the Energy Department’s daily work.", image:"/projet-mmm-images/Tableau de bord.png", alt:fr ? "Tableau de bord de facturation énergie" : "Energy billing dashboard", caption:fr ? "Factures → données → tableaux de bord" : "Invoices → data → dashboards" },
    wild:{ title:fr ? ["SUIVRE", "LA TRACE."] : ["FOLLOW", "THE TRACKS."], label:"WILDLENS / MSPR / 2025", text:fr ? "Une empreinte comme point de départ. Une chaîne data et IA pour reconnaître l’animal." : "An animal footprint as a starting point. A data and AI pipeline to identify its owner.", image:"/projet-MSPR1/Nom d'animal par image.png", alt:fr ? "Identification des espèces dans le projet WildLens" : "Species identification in WildLens", caption:fr ? "Observer / Structurer / Reconnaître" : "Observe / Structure / Recognise" },
  }[kind];
  return <header className={`${styles.intro} ${styles[kind]}`}><Link className={styles.back} href="/pro/realisations">← {fr ? "Toutes les réalisations" : "All projects"}</Link><p className={styles.label}>{data.label}</p><div className={styles.composition}><div><KineticTitle lines={data.title} /><p className={styles.description}>{data.text}</p><a className={styles.read} href="#case-content">{fr ? "Dans les détails" : "Into the details"} ↓</a></div><TiltPrint className={styles.art}><Image src={data.image} alt={data.alt} width={1000} height={700} priority /><span>{data.caption}</span></TiltPrint></div></header>;
}

export function ImageDialog({ image, onClose }: { image:{image:string;alt:string}|null; onClose:()=>void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { lang } = useLanguage();
  useEffect(() => {
    const dialog = ref.current;
    if (!image || !dialog) return;
    dialog.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { dialog.close(); document.body.style.overflow = overflow; };
  },[image]);
  return <dialog ref={ref} className={styles.dialog} aria-label={image?.alt} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    {image && <div><button autoFocus onClick={onClose}>{lang === "fr" ? "Fermer" : "Close"} ×</button><Image src={image.image} alt={image.alt} width={1600} height={1000} sizes="95vw" /><p>{image.alt}</p></div>}
  </dialog>;
}
