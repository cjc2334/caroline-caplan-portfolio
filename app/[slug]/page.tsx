import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import SidebarLayout from "@/components/SidebarLayout";
import ProjectBlocks from "@/components/ProjectBlocks";

type Props = { params: Promise<{ slug: string }> };

// Build one page per project at build time; any other URL is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <SidebarLayout>
      <article className="page">
        <header className="page-header">
          <h1 className="page-title-text">{project.title}</h1>
          <p className="page-description">{project.description}</p>
        </header>
        <ProjectBlocks blocks={project.blocks} />
      </article>
    </SidebarLayout>
  );
}
