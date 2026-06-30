import Image from "next/image";
import { GraduationCap } from "lucide-react";

export default function StudySection({
  study,
}: {
  study: any[];
}) {
  return (
    <section id="study" className="section">
      <h2 className="mb-8 text-5xl font-black">
        /Study
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        {study.map((s) => {
          const card = (
            <div
              className="card p-7 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start gap-4">
                {s.logo ? (
                  <Image
                    src={s.logo}
                    alt={s.school}
                    width={80}
                    height={80}
                    className="h-16 w-16 rounded-2xl border border-black/10 bg-white object-contain p-2"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white">
                    <GraduationCap />
                  </div>
                )}

                <div className="flex-1">
                  <h3 className="text-2xl font-black">
                    {s.school}
                  </h3>

                  <p className="font-bold text-neutral-600">
                    {s.degree}
                  </p>

                  <p className="mt-3 text-neutral-600">
                    {s.description}
                  </p>

                  <p className="mt-4 text-sm font-bold">
                    {s.startYear} - {s.endYear}
                  </p>

                  {s.link && (
                    <a
                      href={s.link}
                      target="_blank"
                      className="mt-4 inline-block text-sm font-bold underline"
                    >
                      Visit Website →
                    </a>
                  )}
                </div>
              </div>
            </div>
          );

          return <div key={s.id}>{card}</div>;
        })}
      </div>
    </section>
  );
}