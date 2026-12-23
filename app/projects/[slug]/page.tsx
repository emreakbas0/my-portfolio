import { notFound } from "next/navigation";
import { Suspense } from "react";
import { projects, projectTitle } from "../../portfolio";
import { ProjectDetail } from "../../sections";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const project = await getProject(params);
  return { title: projectTitle(project, "en"), description: project.summary.en };
}

async function ProjectContent({ params }: PageProps<"/projects/[slug]">) {
  return <ProjectDetail project={await getProject(params)} />;
}

export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<main className="inside" aria-busy="true"><progress /></main>}>
      <ProjectContent {...props} />
    </Suspense>
  );
}
