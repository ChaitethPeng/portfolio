// import Image from "next/image";
// import { Code2 } from "lucide-react";

// function levelColor(level: number) {
//   if (level >= 85) return "bg-green-500";
//   if (level >= 70) return "bg-blue-500";
//   if (level >= 50) return "bg-yellow-500";
//   return "bg-red-500";
// }

// export default function SkillsSection({ skills }: { skills: any[] }) {
//   return (
//     <section id="skills" className="section">
//       <h2 className="mb-8 text-5xl font-black">/Skills</h2>

//       <div className="grid gap-4 md:grid-cols-3">
//         {skills.map((s) => (
//           <div className="card p-6" key={s.id}>
//             <div className="flex items-center gap-4">
//               {s.icon && s.icon.startsWith("/") ? (
//                 <Image
//                   src={s.icon}
//                   alt={s.name}
//                   width={56}
//                   height={56}
//                   className="h-14 w-14 rounded-2xl bg-white object-contain p-2"
//                 />
//               ) : (
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white">
//                   <Code2 />
//                 </div>
//               )}

//               <div>
//                 <h3 className="text-xl font-black">{s.name}</h3>
//                 <p className="text-sm text-neutral-500">{s.category}</p>
//               </div>
//             </div>

//             <div className="mt-5 flex items-center justify-between text-sm font-bold">
//               <span>Skill Level</span>
//               <span>{s.level}%</span>
//             </div>

//             <div className="mt-2 h-3 rounded-full bg-neutral-200">
//               <div
//                 className={`h-3 rounded-full ${levelColor(Number(s.level))}`}
//                 style={{ width: `${s.level}%` }}
//               />
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
import Image from "next/image";
import { Code2 } from "lucide-react";

function levelColor(level: number) {
  if (level >= 85) return "bg-green-500";
  if (level >= 70) return "bg-blue-500";
  if (level >= 50) return "bg-yellow-500";
  return "bg-red-500";
}

export default function SkillsSection({ skills }: { skills: any[] }) {
  return (
    <section id="skills" className="section">
      <h2 className="mb-8 text-5xl font-black">/Skills</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s) => {
          const level = Number(s.level || 0);

          return (
            <div
              key={s.id}
              className="rounded-[1.5rem] bg-white/90 p-5 shadow-md backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center gap-3">
                {s.icon && s.icon.startsWith("/") ? (
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Image
                      src={s.icon}
                      alt={s.name}
                      width={34}
                      height={34}
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white shadow-sm">
                    <Code2 size={22} />
                  </div>
                )}

                <div className="min-w-0">
                  <h3 className="truncate text-lg font-black">{s.name}</h3>
                  <p className="truncate text-xs text-neutral-500">
                    {s.category}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs font-bold">
                <span>Skill Level</span>
                <span>{level}%</span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-neutral-200">
                <div
                  className={`h-full rounded-full ${levelColor(level)}`}
                  style={{ width: `${level}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}