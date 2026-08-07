import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { getEvidenceByProject } from "@/data/evidence";
import { ProjectDetail } from "@/components/projects/ProjectDetail";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = getProject(resolvedParams.slug);
  
  if (!project) {
    return { title: "Project Not Found | Anti-Illogical" };
  }

  return {
    title: `${project.name} | Anti-Illogical`,
    description: project.summary,
    openGraph: {
      title: `${project.name} | Anti-Illogical`,
      description: project.summary,
      type: "article",
    },
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const project = getProject(resolvedParams.slug);
  
  if (!project) {
    notFound();
  }

  const evidence = getEvidenceByProject(project.slug);

  return <ProjectDetail project={project} evidence={evidence} />;
}