"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { EditorialFooter } from "@/components/Editorial";
import { PrintHeading } from "@/components/PrintMotion";
import styles from "@/components/PrintPages.module.css";
type Post = { platform:string; date:string; content:string; link:string; image?:string };
const safeUrl = (value:unknown): value is string => typeof value === "string" && /^https:\/\//.test(value);
export default function ReseauxPage() {
  const { lang } = useLanguage();
  const fr = lang === "fr";
  const [posts,setPosts] = useState<Post[]>([]);
  const [loading,setLoading] = useState(true);
  const [playing,setPlaying] = useState(false);
  const [hostname,setHostname] = useState("");
  useEffect(() => {
    setHostname(window.location.hostname);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(),8000);
    async function load() {
      try {
        const res = await fetch("/api/socials",{signal:controller.signal});
        if (!res.ok || !res.headers.get("content-type")?.includes("application/json")) return;
        const data = await res.json();
        if (data.success && Array.isArray(data.posts)) setPosts(data.posts.filter((post:Post) => typeof post.content === "string" && safeUrl(post.link) && !post.content.includes("post de test")));
      } catch { /* Direct channel links remain available. */ }
      finally { clearTimeout(timeout); setLoading(false); }
    }
    void load();
    return () => { clearTimeout(timeout); controller.abort(); };
  },[]);
  const socials = [
    ["YouTube",fr ? "Vidéos, projets & devlogs" : "Videos, projects & devlogs","https://www.youtube.com/@yololaxe"],
    ["Instagram",fr ? "Les coulisses en images" : "Behind the scenes","https://www.instagram.com/yololaxe"],
    ["X / Twitter",fr ? "Annonces & nouvelles du moment" : "Updates & announcements","https://twitter.com/yololaxe"],
    ["Patreon",fr ? "Pour soutenir les projets" : "Support the projects","https://www.patreon.com/yololaxe"],
  ];
  return <div id="top" className={styles.page}><div className={styles.wrap}>
    <PrintHeading number="02.2" lines={fr ? ["ON GARDE", "LE CONTACT."] : ["STAY", "TUNED."]} intro={fr ? "Le code avance, les parties s’enchaînent. Les nouvelles et les coulisses se partagent ici." : "The code grows, the games keep going. This is where I share updates and what happens behind the scenes."}><span>@yololaxe / {fr ? "sur les réseaux" : "on socials"}</span></PrintHeading>
    <section className={styles.broadcast} aria-labelledby="twitch-title"><div className={styles.screen}>{playing && hostname ? <iframe title={fr ? "Lecteur Twitch de Yololaxe" : "Yololaxe Twitch player"} src={`https://player.twitch.tv/?channel=yololaxe&parent=${encodeURIComponent(hostname)}&autoplay=false`} allowFullScreen allow="fullscreen" /> : <><div className={styles.screenTop}><span>YOLOLAXE TV</span><span>CH. 01</span></div><button onClick={() => setPlaying(true)}><span aria-hidden="true">▷</span>{fr ? "Ouvrir le lecteur Twitch" : "Open Twitch player"}</button><p>{fr ? "Jeux, code & discussions." : "Games, code & conversations."}</p></>}</div><div className={styles.broadcastInfo}><p className={styles.meta}>TWITCH / YOLOLAXE</p><h2 id="twitch-title">{fr ? "On lance une partie ?" : "One more game?"}</h2><p>{fr ? "Retrouve-moi sur Twitch pour les streams, les jeux et les échanges avec la communauté." : "Find me on Twitch for streams, games and conversations with the community."}</p><div className={styles.links}><a href="https://www.twitch.tv/yololaxe" target="_blank" rel="noreferrer">{fr ? "Ouvrir la chaîne" : "Open the channel"} ↗</a>{playing && <button onClick={() => setPlaying(false)}>{fr ? "Fermer le lecteur" : "Close player"} ×</button>}</div></div></section>
    <nav className={styles.section} aria-label={fr ? "Mes réseaux sociaux" : "My social channels"}>{socials.map(([name,desc,url],index) => <a className={styles.socialRow} key={name} href={url} target="_blank" rel="noreferrer"><span>0{index+2}</span><strong>{name}</strong><small>{desc}</small><span aria-hidden="true">↗</span></a>)}</nav>
    <section className={styles.section} aria-labelledby="news-title"><h2 id="news-title">{fr ? "Les dernières nouvelles." : "The latest news."}</h2>{loading ? <p role="status">{fr ? "Les nouvelles arrivent…" : "Fetching updates…"}</p> : posts.length ? <div className={styles.feed}>{posts.map((post,index) => <article key={post.link+index}><a href={post.link} target="_blank" rel="noreferrer"><small>{post.platform} / {post.date}</small>{safeUrl(post.image) && <Image src={post.image} alt="" width={600} height={350} sizes="(max-width:600px) 90vw, 30vw" unoptimized />}<p>{post.content}</p><span aria-hidden="true">↗</span></a></article>)}</div> : <p className={styles.empty}>{fr ? "Pas de nouvelles à afficher ici pour le moment. Les derniers posts sont à retrouver directement sur mes réseaux, juste au-dessus." : "No updates to show here right now. Find the latest posts directly on my channels above."}</p>}</section>
  </div><EditorialFooter personal /></div>;
}
