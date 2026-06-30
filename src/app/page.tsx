import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StudySection from "@/components/StudySection";
import ActivitiesSection from "@/components/ActivitiesSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import LessonsSection from "@/components/LessonsSection";
import ContactSection from "@/components/ContactSection";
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
    <main className="bg-grid min-h-screen pt-48">
      <Navbar />
      <Hero profile={profile} />
      <StudySection study={study} />

      <section id="work" className="section">
        <div className="rounded-[2rem] bg-neutral-900 p-8 text-white md:p-12">
          <h2 className="mb-8 text-5xl font-black">/Experience</h2>

          {experience.map((e) => (
            <div className="border-b border-white/10 py-6" key={e.id}>
              <div className="flex flex-col justify-between gap-2 md:flex-row">
                <div>
                  <h3 className="text-2xl font-black">{e.company}</h3>
                  <p className="text-white/60">{e.position}</p>
                </div>

                <p>{e.startDate} - {e.current ? "Now" : e.endDate}</p>
              </div>

              <p className="mt-3 text-white/60">{e.description}</p>
            </div>
          ))}
        </div>
      </section>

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
    </main>
  );
}