import { latestBlogs } from "@/data/blogs";
import { BlogCard } from "@/components/blog-card";
import { SectionHeading } from "@/components/section-heading";

export function BlogsSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <SectionHeading
        eyebrow="Writing"
        title="On building things — beyond the code"
        href="/blogs"
        linkLabel="All posts"
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {latestBlogs.map((blog) => (
          <BlogCard key={blog.slug} blog={blog} />
        ))}
      </div>
    </section>
  );
}
