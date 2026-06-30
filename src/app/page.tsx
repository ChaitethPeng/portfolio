import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StudySection from "@/components/StudySection";
import ActivitiesSection from "@/components/ActivitiesSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import LessonsSection from "@/components/LessonsSection";
import ContactSection from "@/components/ContactSection";
import TechBackground from "@/components/TechBackground";
import ExperienceSection from "@/components/ExperienceSection";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const [profile, study, experience, skills, projects, activities, lessons] =
    await Promise.all([
      prisma.profile.findFirst(),
      prisma.study.findMany({ orderBy: { id: "desc" } }),
      prisma.experience.findMany({ orderBy: { id: "desc" } }),
      prisma.skill.findMany({ orderBy: { id: "desc" } }),
      prisma.project.findMany({ orderBy: { id: "desc" } }),
      prisma.activity.findMany({ orderBy: { id: "desc" } }),
      prisma.lesson.findMany({
        orderBy: { id: "desc" },
        include: { files: true },
      }),
    ]);

  return (
    <main className="relative isolate min-h-screen overflow-x-hidden">
      <TechBackground />

      <div className="relative z-10 pt-24">
        <Navbar />
        <Hero profile={profile} />
        <StudySection study={study} />

        <ExperienceSection experience={experience} />

        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />

        <ActivitiesSection
          activities={activities.map((a) => ({
            ...a,
            eventDate: a.eventDate.toISOString(),
          }))}
        />

        <LessonsSection lessons={lessons} />
        <ContactSection profile={profile} />
      </div>
    </main>
  );
}