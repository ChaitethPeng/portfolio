import Image from "next/image";
import {
  ArrowDown,
  Mail,
  MapPin,
  Sparkles,
  Code2,
  Database,
  GraduationCap,
} from "lucide-react";

export default function Hero({ profile }: { profile: any }) {
  return (
    <section className="section pt-12">
      <div className="modern-card relative overflow-hidden p-6 md:p-10">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-400/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-400/25 blur-3xl" />

        <div className="relative grid items-center gap-10 md:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Available for new project
            </div>

            <p className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-[0.3em] text-indigo-500">
              <Sparkles size={16} />
              Digital Technology Person
            </p>

            <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-slate-950 md:text-7xl">
              Full Stack <br />
              Developer & <br />
              <span className="gradient-text">Data Analyst</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              {profile?.bio}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                Let’s Talk
              </a>

              <a
                href="#projects"
                className="rounded-full border border-black/10 bg-white px-6 py-3 font-bold text-slate-900 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                View Projects
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              {profile?.address && (
                <span className="tech-pill flex items-center gap-2">
                  <MapPin size={16} />
                  {profile.address}
                </span>
              )}

              {profile?.email && (
                <span className="tech-pill flex items-center gap-2">
                  <Mail size={16} />
                  {profile.email}
                </span>
              )}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-blue-400/30 to-purple-400/30 blur-2xl" />

            <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-100 to-purple-100 shadow-2xl">
              <Image
                src={profile?.image || "/images/profile.png"}
                alt={profile?.name || "Profile"}
                width={900}
                height={1100}
                priority
                className="h-[520px] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="relative mt-8 grid gap-4 md:grid-cols-3">
          <div className="stat-card">
            <Code2 className="text-blue-600" />
            <h3 className="mt-3 text-3xl font-black text-blue-600">3+</h3>
            <p className="text-slate-500">Years IT & Teaching</p>
          </div>

          <div className="stat-card">
            <Database className="text-cyan-600" />
            <h3 className="mt-3 text-3xl font-black text-cyan-600">10+</h3>
            <p className="text-slate-500">Technology Skills</p>
          </div>

          <div className="stat-card">
            <GraduationCap className="text-purple-600" />
            <h3 className="mt-3 text-3xl font-black text-purple-600">G12</h3>
            <p className="text-slate-500">KSHRD Data Analytics</p>
          </div>
        </div>

        <div className="relative mt-10 flex justify-center">
          <a
            href="#study"
            className="flex flex-col items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
          >
            Scroll down
            <ArrowDown />
          </a>
        </div>
      </div>
    </section>
  );
}