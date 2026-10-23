"use client";
import SpaceHeader from "@/components/SpaceHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { EditorialFooter } from "@/components/Editorial";
import { PrintHeading } from "@/components/PrintMotion";
import styles from "@/components/PrintPages.module.css";
export default function CVPage() {
  const {lang} = useLanguage();
  const fr = lang === "fr";
  return <><SpaceHeader /><div id="top" className={styles.page}><div className={styles.wrap}><PrintHeading number="01.4" lines={fr ? ["LE FORMAT", "À EMPORTER."] : ["THE TAKE", "AWAY EDITION."]} intro={fr ? "Mon parcours et mes compétences, réunis dans un document à garder sous la main." : "My background and skills, in one document to keep at hand."} /><div className={styles.cvLayout}><aside><span className={styles.meta}>ALBAN MORAGNY / CV</span><p>{fr ? "Le document est consultable ici, ou dans un nouvel onglet si votre navigateur n’affiche pas les PDF." : "Read it here, or open it in a new tab if your browser does not display PDFs."}</p><div className={styles.links}><a href="/cv.pdf" download="CV_Alban_Moragny.pdf">{fr ? "Télécharger" : "Download"} ↓</a><a href="/cv.pdf" target="_blank" rel="noreferrer">{fr ? "Ouvrir le PDF" : "Open PDF"} ↗</a></div></aside><iframe title={fr ? "CV d’Alban Moragny" : "Alban Moragny’s CV"} src="/cv.pdf" className={styles.cvFrame} /></div></div><EditorialFooter /></div></>;
}
