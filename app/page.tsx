"use client";

import { ArrowUpRight, Download, MapPin } from "lucide-react";
import styles from "./education.module.css";
import { countries, places } from "./travel/places";
import Link from "next/link";
import { projects, skills } from "./portfolio";
import { Timeline } from "./experience/timeline";
import { ProjectCards } from "./projects/cards";
import { usePortfolio } from "./shell";
import { Signal } from "./signal";

function SectionTitle({ id, number, title, href }: {
  id: string;
  number: string;
  title: string;
  href?: string;
}) {
  const label = (
    <>
      <span aria-hidden="true">{number}</span>
      {title}
      {href && <ArrowUpRight size={20} aria-hidden="true" />}
    </>
  );
  return (
    <h2 id={id} className="section-title">
      {href ? <Link href={href}>{label}</Link> : <span>{label}</span>}
    </h2>
  );
}

export default function Home() {
  const { t, tr } = usePortfolio();

  return (
    <main className="home">
      <section className="box hero">
        <Signal />
        <span className="tag">{t.role}</span>
        <h1>{t.hello}<span>.</span></h1>
        <p>{t.intro}</p>
        <div className="hero-actions flex flex-wrap items-center gap-6">
          <Link className="primary" href="#projects">{t.view} <ArrowUpRight size={17} /></Link>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/about">{t.about} <ArrowUpRight size={17} /></Link>
            <a href="/cv" download="Emre_Akbas_Resume_EN.pdf" className="cv-link">
              {tr ? "CV’yi indir" : "Download CV"} <Download size={16} />
            </a>
          </div>
        </div>
      </section>
      <section id="experience" aria-labelledby="experience-title">
        <SectionTitle id="experience-title" number="01" href="/experience" title={tr ? "İş deneyimleri" : "Work experience"} />
        <div className="box work-history"><Timeline /></div>
      </section>
      <section id="education" aria-labelledby="education-title">
        <SectionTitle id="education-title" number="02" title={tr ? "Eğitim" : "Education"} />
        <div className={`box ${styles.content}`}>
          <div>
            <div className={styles.meta}>
              <span><time dateTime="2020-09">{tr ? "Eyl" : "Sep"} 2020</time> – <time dateTime="2025-06">{tr ? "Haz" : "Jun"} 2025</time></span>
              <span><MapPin size={14} /> Eskişehir, Türkiye</span>
            </div>
            <h3>{tr ? "Eskişehir Teknik Üniversitesi" : "Eskişehir Technical University"}</h3>
            <p>{tr ? "Bilgisayar Mühendisliği Lisans Programı" : "Bachelor’s Degree in Computer Engineering"}</p>
            <ul>
              <li>{tr ? "GNO 3,08 / 4,00" : "GPA 3.08 / 4.00"}</li>
              <li>{tr ? "Onur derecesi" : "Graduated with honours"}</li>
              <li>{tr ? "%100 İngilizce" : "100% English"}</li>
            </ul>
          </div>
          <Link className={styles.thesis} href="/projects/federated-learning">
            <span className="tag">{tr ? "Bitirme projesi" : "Graduation thesis"} <ArrowUpRight size={18} /></span>
            {tr ? "Derin öğrenme ve federe öğrenme ile beyin tümörlerinin sınıflandırılması" : "Brain Tumor Classification Using Deep Learning and Federated Learning"}
            <span>TÜBİTAK 2209-A</span>
          </Link>
        </div>
      </section>
      <section id="projects" aria-labelledby="projects-title">
        <SectionTitle id="projects-title" number="03" href="/projects" title={tr ? "Projelerim" : "My projects"} />
        <ProjectCards items={projects} home />
      </section>
      <section className="compact" id="skills" aria-labelledby="skills-title">
        <SectionTitle id="skills-title" number="04" href="/skills" title={t.tools} />
        <Link className="box stack" href="/skills">
          {skills.map(([en, turkish, ...tools]) => (
            <span className="stack-group" key={en}>
              <small>{tr ? turkish : en}</small>
              <span className="chips">{tools.slice(0, 3).map(item => <span key={item}>{item}</span>)}</span>
            </span>
          ))}
        </Link>
      </section>
      <section className="compact" id="travel" aria-labelledby="travel-title">
        <SectionTitle id="travel-title" number="05" href="/travel" title={t.journal} />
        <Link className="box trip" href="/travel">
          <span className="trip-top"><MapPin size={20} /></span>
          <span>
            <strong>{tr ? "Haritayı keşfet" : "Explore the map"}</strong>
            <small>{countries.size} {tr ? "ülke" : "countries"} · {places.length} {tr ? "şehir" : "cities"}</small>
          </span>
        </Link>
      </section>
    </main>
  );
}
