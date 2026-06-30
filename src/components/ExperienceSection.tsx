import {
  Briefcase,
  Calendar,
  ArrowUpRight,
} from "lucide-react";

export default function ExperienceSection({
  experience,
}: {
  experience: any[];
}) {
  return (
    <section id="experience" className="section">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/40 bg-white/70 p-8 backdrop-blur-xl md:p-12">
        
        {/* Glow Effect */}
        <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-purple-400/10 blur-3xl" />

        <div className="relative">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-bold text-cyan-700">
            <Briefcase size={16} />
            Professional Journey
          </div>

          <h2 className="mb-10 text-5xl font-black">
            /Experience
          </h2>

          <div className="space-y-6">
            {experience.map((e, index) => (
              <div
                key={e.id}
                className="group rounded-3xl border border-black/5 bg-white/80 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  
                  <div className="flex gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg">
                      <Briefcase size={24} />
                    </div>

                    <div>
                      <h3 className="text-2xl font-black">
                        {e.company}
                      </h3>

                      <p className="mt-1 font-semibold text-cyan-600">
                        {e.position}
                      </p>

                      <p className="mt-4 leading-7 text-neutral-600">
                        {e.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-sm font-bold text-neutral-700">
                    <Calendar size={15} />
                    {e.startDate} - {e.current ? "Present" : e.endDate}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4">
                  <span className="text-sm text-neutral-500">
                    Experience #{index + 1}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}