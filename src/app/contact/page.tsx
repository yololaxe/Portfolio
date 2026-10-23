"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import SpaceHeader from "@/components/SpaceHeader";
import { KineticTitle } from "@/components/PrintMotion";
import { useLanguage } from "@/components/LanguageProvider";

const email = "amoragny@gmail.com";
export default function Contact() {
  const { lang } = useLanguage();
  const fr = lang === "fr";
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const body = `${fr ? "Bonjour Alban," : "Hello Alban,"}\n\n${message}\n\n${name}`;
  const params = new URLSearchParams({ subject: subject || (fr ? "Prise de contact — Portfolio" : "Portfolio enquiry"), body });
  const mailto = `mailto:${email}?${params.toString().replace(/\+/g, "%20")}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject || (fr ? "Prise de contact — Portfolio" : "Portfolio enquiry"))}&body=${encodeURIComponent(body)}`;
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.href = mailto;
    setStatus(fr ? "Votre messagerie a été sollicitée. Vérifiez le brouillon puis envoyez-le. Si rien ne s’ouvre, utilisez Gmail ou copiez l’adresse ci-dessous." : "Your email app has been requested. Review and send the draft. If nothing opens, use Gmail or copy the address below.");
  }
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus(fr ? "Adresse e-mail copiée." : "Email address copied."); }
    catch { setStatus(fr ? "Sélectionnez l’adresse affichée pour la copier : amoragny@gmail.com" : "Select the displayed address to copy it: amoragny@gmail.com"); }
  }
  return <><SpaceHeader /><div id="top" className="contact-page">
    <div className="contact-intro"><p className="contact-kicker">{fr ? "Un projet, une question, une rencontre" : "A project, a question, a conversation"}</p><KineticTitle lines={fr ? ["UN PETIT", "MOT ?"] : ["DROP ME", "A LINE."]} /><p>{fr ? "Développement web, API, outils internes, automatisation ou data : expliquez-moi votre besoin et ce que vous souhaitez construire." : "Web development, APIs, internal tools, automation or data: tell me what you need and what you want to build."}</p></div>
    <div className="contact-columns"><form onSubmit={prepare} className="contact-form">
      <h2>{fr ? "Préparer votre message" : "Prepare your message"}</h2>
      <label htmlFor="contact-name">{fr ? "Votre nom" : "Your name"}</label><input id="contact-name" name="name" autoComplete="name" required maxLength={120} value={name} onChange={event => setName(event.target.value)} />
      <label htmlFor="contact-subject">{fr ? "Sujet" : "Subject"}</label><input id="contact-subject" name="subject" required maxLength={180} value={subject} onChange={event => setSubject(event.target.value)} placeholder={fr ? "Projet web, demande de devis, collaboration…" : "Web project, quote request, collaboration…"} />
      <label htmlFor="contact-message">{fr ? "Votre message" : "Your message"}</label><textarea id="contact-message" name="message" rows={7} required maxLength={6000} value={message} onChange={event => setMessage(event.target.value)} placeholder={fr ? "Votre besoin, vos délais, votre budget si vous le connaissez…" : "Your requirements, timeline and budget if known…"} />
      <p className="contact-help">{fr ? "Ce formulaire prépare un e-mail dans votre messagerie. Vous validez vous-même son envoi." : "This form prepares an email in your email app. You review and send it yourself."}</p>
      <div className="contact-actions"><button type="submit">{fr ? "Ouvrir ma messagerie" : "Open my email app"} ↗</button><a href={gmail} target="_blank" rel="noreferrer">{fr ? "Ouvrir dans Gmail" : "Open in Gmail"} ↗</a></div>
    </form><aside className="contact-details"><h2>{fr ? "Contact direct" : "Direct contact"}</h2><a className="contact-email" href={`mailto:${email}`}>{email}</a><button type="button" onClick={copy}>{fr ? "Copier l’adresse" : "Copy address"} ↗</button><div><h3>LinkedIn</h3><a href="https://www.linkedin.com/in/alban-moragny-758714291/" target="_blank" rel="noreferrer">Alban Moragny ↗</a></div><div><h3>{fr ? "De l’idée au devis" : "From idea to quote"}</h3><p>{fr ? "Prestations proposées via micro-entreprise. Un premier échange permet de définir le besoin, estimer la charge et établir un devis." : "Services offered through a sole proprietorship. An initial discussion helps define your needs, estimate the workload and prepare a quote."}</p></div><div><h3>{fr ? "Explorer le portfolio" : "Explore the portfolio"}</h3><Link href="/pro">{fr ? "Espace professionnel" : "Professional portfolio"} →</Link><Link href="/hobbies">{fr ? "Espace personnel" : "Personal world"} →</Link></div></aside></div>
    <p role="status" aria-live="polite" className="contact-status">{status}</p>
  </div></>;
}
