"use client";

import Link from "next/link";
import { useState } from "react";
import { categories, projects, projectTitle, skills, type Project } from "./portfolio";
import { Timeline } from "./experience/timeline";
import { ProjectCards, ProjectTools } from "./projects/cards";
import { usePortfolio } from "./shell";
import { Signal } from "./signal";

function Page({ title, children }: { title: string; children: React.ReactNode }) {
  const { t } = usePortfolio();
  return (
    <main className="inside">
      <Link className="back" href="/">←　{t.home}</Link>
      <h1>{title}<span>.</span></h1>
      {children}
    </main>
  );
}

export function Projects() {
  const { lang, t } = usePortfolio();
  const [filter, setFilter] = useState<keyof typeof categories>("all");
  const keys = Object.keys(categories) as (keyof typeof categories)[];
  return (
    <Page title={t.projects}>
      <div className="filters">
        {keys.map(key => (
          <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {categories[key][lang]}
          </button>
        ))}
      </div>
      <ProjectCards items={projects.filter(p => filter === "all" || p.category === filter)} />
    </Page>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const { t, lang, tr } = usePortfolio();
  const index = projects.findIndex(p => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  return (
    <main className="inside">
      <Link className="back" href="/projects">←　{t.projects}</Link>
      <article className="box detail">
        <Signal />
        <span className="tag">{categories[project.category][lang]}</span>
        <h1>{projectTitle(project, lang)}<span>.</span></h1>
        <h2>{project.subtitle[lang]}</h2>
        <p>{project.summary[lang]}</p>
        <ProjectTools project={project} />
      </article>
      <Link className="next-project" href={`/projects/${next.slug}`}>
        <span className="tag">{tr ? "Sonraki proje" : "Next project"}</span>
        <strong>{projectTitle(next, lang)} →</strong>
      </Link>
    </main>
  );
}

export function Experience() {
  const { t } = usePortfolio();
  return (
    <Page title={t.experience}>
      <div className="box work-history"><Timeline standalone /></div>
    </Page>
  );
}

export function Skills() {
  const { t, tr } = usePortfolio();
  return (
    <Page title={t.skills}>
      <div className="collection">
        {skills.map(([en, turkish, ...tools]) => (
          <section className="box" key={en}>
            <h2>{tr ? turkish : en}</h2>
            <div className="chips">{tools.map(tool => <span key={tool}>{tool}</span>)}</div>
          </section>
        ))}
      </div>
    </Page>
  );
}

export function About() {
  const { t } = usePortfolio();
  return (
    <Page title={t.about}>
      <section className="box detail">
        <Signal />
        <span className="tag">{t.role}</span>
        <p>{t.bio}</p>
        <div className="flex flex-wrap gap-6">
          <Link href="/experience">{t.experience} ↗</Link>
          <Link href="/skills">{t.skills} ↗</Link>
          <Link href="/projects">{t.projects} ↗</Link>
        </div>
      </section>
    </Page>
  );
}
