import Image from "next/image";
import { GraduationCap, ArrowUpRight } from "lucide-react";

export default function StudySection({ study }: { study: any[] }) {
  return (
    <section id="study" className="section">
      <h2 className="mb-8 text-5xl font-black text-slate-950">
        <span className="text-indigo-600">/</span>Study
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        {study.map((s) => (
          <div key={s.id} className="modern-card group p-6">
            <div className="flex items-start gap-4">
              {s.logo ? (
                <Image
                  src={s.logo}
                  alt={s.school}
                  width={80}
                  height={80}
                  className="h-16 w-16 rounded-2xl border border-black/10 bg-white object-contain p-2 shadow-sm"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                  <GraduationCap />
                </div>
              )}

              <div className="flex-1">
                <h3 className="text-2xl font-black text-slate-950">
                  {s.school}
                </h3>

                <p className="font-bold text-indigo-600">{s.degree}</p>

                <p className="mt-3 leading-7 text-slate-600">
                  {s.description}
                </p>

                <p className="mt-4 text-sm font-bold text-slate-500">
                  {s.startYear} - {s.endYear}
                </p>

                {s.link && (
                  <a
                    href={s.link}
                    target="_blank"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 transition hover:text-purple-600"
                  >
                    Visit Website <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}