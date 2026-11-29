import { Hero } from "@/components/hero";
import { Divider } from "@/components/divider";
import { FeaturedProjects } from "@/components/featured-projects";
import { ExperienceSection } from "@/components/experience-section";
import { ActivitySection } from "@/components/activity-section";

export default function Home() {
  return (
    <main>
      <Hero />
      <Divider />
      <FeaturedProjects />
      <Divider />
      <ExperienceSection />
      <Divider />
      <ActivitySection />
    </main>
  );
}
