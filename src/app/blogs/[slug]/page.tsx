import { Suspense } from "react";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

const blogs = [
  { slug: "Blog1", title: "This is Blog Post 1" },
  { slug: "Blog2", title: "This is Blog Post 2" },
];

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export default function BlogPosts({ params }: Props) {
  return (
    <Suspense fallback={<div>Loading....</div>}>
      <BlogContent params={params} />
    </Suspense>
  );
}

async function BlogContent({ params }: Props) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);
  if (!blog) notFound();
  return <div>{blog.title}</div>;
}
