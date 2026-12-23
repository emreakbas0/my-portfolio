"use client";

import { MapPin } from "lucide-react";
import { experience } from "../portfolio";
import { usePortfolio } from "../shell";
import styles from "./timeline.module.css";

export function Timeline({ standalone = false }: { standalone?: boolean }) {
  const { lang } = usePortfolio();
  const Title = standalone ? "h2" : "h3";
  const month = new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-US", {
    month: "short", year: "numeric", timeZone: "UTC",
  });

  return (
    <ol className={`timeline ${styles.list}`}>
      {experience.map(job => (
        <li key={job.company}>
          <div className={styles.meta}>
            <div>
              <time dateTime={job.start}>{month.format(new Date(job.start))}</time>
              {" – "}
              <time dateTime={job.end}>{month.format(new Date(job.end))}</time>
            </div>
            <span><MapPin size={15} aria-hidden="true" />{job.city}, Türkiye</span>
          </div>
          <div className={styles.description}>
            <Title>{job.company}</Title>
            <div className={styles.role}>{job.role[lang]}</div>
            <p>{job.summary[lang]}</p>
            {job.tools.length > 0 && (
              <ul className="chips">
                {job.tools.map(tool => <li key={tool}><span>{tool}</span></li>)}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
