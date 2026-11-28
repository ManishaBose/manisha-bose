import { Suspense } from "react";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

const projects = [
  { slug: "Project1", title: "This is Project1" },
  { slug: "Project2", title: "This is Project2" },
];

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDes({ params }: Props) {
  return (
    <Suspense fallback={<div>Loading....</div>}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return <div>{project.title}</div>;
}
