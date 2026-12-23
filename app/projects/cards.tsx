import Link from "next/link";
import { ArrowUpRight, Brain, House, Landmark, NotebookPen, ScanLine, Layers, type LucideIcon } from "lucide-react";
import { categories, projectTitle, type Project } from "../portfolio";
import { usePortfolio } from "../shell";
import styles from "./cards.module.css";

const icons: Record<string, LucideIcon> = {
  "federated-learning": Brain,
  "real-estate-platform": House,
  "banking-management": Landmark,
  "blog-management": NotebookPen,
  "pneumonia-detection": ScanLine,
};

export function ProjectTools({ project }: { project: Project }) {
  const { tr } = usePortfolio();
  return (
    <ul className="chips" aria-label={tr ? "Teknolojiler ve yöntemler" : "Technologies and methods"}>
      {project.tools.map(tool => <li className="flex" key={tool}><span>{tool}</span></li>)}
    </ul>
  );
}

export function ProjectCards({ items, home = false }: { items: Project[]; home?: boolean }) {
  const { lang } = usePortfolio();
  const Title = home ? "h3" : "h2";
  return (
    <div className={`collection ${styles.grid}`} aria-live="polite">
      {items.map(project => {
        const Icon = icons[project.slug] ?? Layers;
        return (
          <Link className={`box ${styles.card}`} key={project.slug} href={`/projects/${project.slug}`}>
            <div className={styles.top}>
              <span className="tag"><Icon size={18} />{categories[project.category][lang]}</span>
              <ArrowUpRight className="card-arrow" size={19} />
            </div>
            <Title>{projectTitle(project, lang)}</Title>
            <p>{project.description[lang]}</p>
            <ProjectTools project={project} />
          </Link>
        );
      })}
    </div>
  );
}
