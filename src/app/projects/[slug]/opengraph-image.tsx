import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Project";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return renderOg({
    eyebrow: `${project.kind} · ${project.year}`,
    title: project.name,
    footer: project.demonstrates,
  });
}
