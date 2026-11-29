import { Hero } from "@/components/hero";
import { Divider } from "@/components/divider";
import { FeaturedProjects } from "@/components/featured-projects";

export default function Home() {
  return (
    <main>
      <Hero />
      <Divider />
      <FeaturedProjects />
    </main>
  );
}
