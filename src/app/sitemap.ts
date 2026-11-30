import type { MetadataRoute } from "next";
import { blogs } from "@/data/blogs";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/experience", "/projects", "/blogs"].map((path) => ({
    url: `${site.url}${path}`,
    priority: path === "" ? 1 : 0.8,
  }));
  const projectPages = projects.map((p) => ({
    url: `${site.url}/projects/${p.slug}`,
    priority: 0.7,
  }));
  const blogPages = blogs.map((b) => ({
    url: `${site.url}/blogs/${b.slug}`,
    lastModified: b.date,
    priority: 0.7,
  }));
  return [...pages, ...projectPages, ...blogPages];
}
