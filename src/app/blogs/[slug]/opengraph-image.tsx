import { notFound } from "next/navigation";
import { getBlog, blogs } from "@/data/blogs";
import { formatDate } from "@/lib/format";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Blog post";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();
  return renderOg({
    eyebrow: "The journal",
    title: blog.title,
    footer: `${formatDate(blog.date)} · ${blog.readingTime} min read`,
  });
}
