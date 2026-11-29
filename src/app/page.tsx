import { Hero } from "@/components/hero";
import { Divider } from "@/components/divider";
import { FeaturedProjects } from "@/components/featured-projects";
import { ExperienceSection } from "@/components/experience-section";
import { SkillsSection } from "@/components/skills-section";
import { ActivitySection } from "@/components/activity-section";
import { EducationSection } from "@/components/education-section";
import { BlogsSection } from "@/components/blogs-section";

export default function Home() {
  return (
    <main>
      <Hero />
      <Divider />
      <FeaturedProjects />
      <Divider />
      <ExperienceSection />
      <Divider />
      <SkillsSection />
      <Divider />
      <ActivitySection />
      <Divider />
      <EducationSection />
      <Divider />
      <BlogsSection />
    </main>
  );
}
