"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

export default function RealisationsPage() {
  const { lang } = useLanguage();
  const isFr = lang === "fr";

  const projects = [
    {
      slug: "2s-agency",
      title: "2S agency",
      label: isFr ? "Projet détaillé" : "Detailed project",
      period: "2024",
      type: isFr ? "Application mobile Flutter" : "Flutter mobile application",
      summary: isFr
        ? "Une application de prise de commande pensée pour accélérer le service en restauration, sur téléphone et tablette."
        : "An order-taking application designed to speed up restaurant service on phones and tablets.",
      tags: ["Flutter", isFr ? "UX terrain" : "Field UX", "Android", "SCRUM"],
      status: isFr ? "Disponible" : "Available",
    },
    {
      slug: "metropole-pole-energie",
      title: isFr ? "IHM facturation énergie" : "Energy billing interface",
      label: isFr ? "Projet entreprise" : "Company project",
      period: "2025 - 2026",
      type: isFr ? "Outil métier et pilotage" : "Business tool and monitoring",
      summary: isFr
        ? "Une interface métier pour centraliser les factures, réduire la ressaisie Excel et donner aux équipes Énergie une lecture plus claire via des tableaux de bord."
        : "A business interface built to centralize invoices, reduce Excel re-entry, and give Energy teams clearer insight through dashboards.",
      tags: [isFr ? "Facturation" : "Billing", isFr ? "Pilotage" : "Monitoring", "Business Objects", isFr ? "Outil interne" : "Internal tool"],
      status: isFr ? "Disponible" : "Available",
    },
    {
      slug: "mspr-wildlens",
      title: "MSPR WildLens",
      label: isFr ? "Projet scolaire" : "Academic project",
      period: "2025",
      type: isFr ? "IA, data et produit" : "AI, data and product",
      summary: isFr
        ? "Une mise en situation professionnelle reconstituée autour d'une solution de reconnaissance d'empreintes animales, de la donnée jusqu'au déploiement cloud."
        : "A professional simulation project around an animal footprint recognition solution, from data design to cloud deployment.",
      tags: ["AI", "Data", "API", "Docker"],
      status: isFr ? "Disponible" : "Available",
    },
    {
      slug: "renblood-ecosystem",
      title: "Renblood ecosystem",
      label: isFr ? "Projet personnel" : "Personal project",
      period: "2021 — 2026",
      type: isFr ? "Écosystème web & Minecraft" : "Web & Minecraft ecosystem",
      summary: isFr
        ? "Depuis 2021 : un univers semi-RP, une API Django, un site React et des mods Java. Architecture, conception, équipe et historique complet."
        : "Since 2021: a semi-roleplay world, Django API, React website and Java mods. Architecture, design, team and complete history.",
      tags: ["React", "Django", "Java Forge", "Game design"],
      status: isFr ? "Disponible" : "Available",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />
      <div className="absolute top-24 right-0 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-16 left-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none" />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-blue-400/80">
            {isFr ? "Portfolio projet" : "Project portfolio"}
          </p>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
            {isFr ? "Mes " : "Selected "}
            <span className="text-gradient-pro">{isFr ? "réalisations" : "work"}</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-400">
            {isFr
              ? "Une sélection de projets conçus pour montrer ce que je sais réellement construire: comprendre un besoin, cadrer une solution, la développer et la rendre utile pour des personnes qui ne parlent pas code."
              : "A selection of projects built to show what I can actually deliver: understand a need, frame a solution, build it, and make it useful for people who do not speak code."}
          </p>
        </motion.section>

        <section className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const isAvailable = isFr ? project.status === "Disponible" : project.status === "Available";

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group rounded-[28px] border border-slate-800 bg-slate-900/50 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-slate-900/70"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400/80">
                      {project.label}
                    </p>
                    <h2 className="mt-3 text-2xl font-bold text-white">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                      {project.period} • {project.type}
                    </p>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                      isAvailable
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-slate-700 bg-slate-800/80 text-slate-400"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-base leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-1 text-xs font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    href={`/pro/realisations/${project.slug}`}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isAvailable
                        ? "border-blue-500/30 bg-blue-500/10 text-blue-300 hover:bg-blue-500/20"
                        : "border-slate-700 bg-slate-800/60 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    {isAvailable
                      ? isFr ? "Voir le projet" : "View project"
                      : isFr ? "Voir l'aperçu" : "Preview"}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </section>

        <div className="mt-16 text-center">
          <Link
            href="/pro"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            {isFr ? "Retour au profil pro" : "Back to professional profile"}
          </Link>
        </div>
      </main>
    </div>
  );
}
