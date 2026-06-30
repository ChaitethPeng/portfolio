import AdminLayout from "@/components/admin/AdminLayout";
import Link from "next/link";
import {
  CalendarDays,
  GraduationCap,
  User,
  Briefcase,
  Code2,
  FolderKanban,
  BookOpen,
} from "lucide-react";

const menus = [
  {
    name: "Activities",
    href: "/admin/activities",
    desc: "Event, album and social activities",
    icon: CalendarDays,
  },
  {
    name: "Study",
    href: "/admin/study",
    desc: "School, university, certificates",
    icon: GraduationCap,
  },
  {
    name: "Profile",
    href: "/admin/profile",
    desc: "Bio, contact and photo",
    icon: User,
  },
  {
    name: "Experience",
    href: "/admin/experience",
    desc: "Work history and current job",
    icon: Briefcase,
  },
  {
    name: "Skills",
    href: "/admin/skills",
    desc: "Add, edit and delete skills",
    icon: Code2,
  },
  {
    name: "Projects",
    href: "/admin/projects",
    desc: "Portfolio project cards",
    icon: FolderKanban,
  },
  {
    name: "Lessons",
    href: "/admin/lessons",
    desc: "Share lesson files and code",
    icon: BookOpen,
  },
];

export default function DashboardPage() {
  return (
    <AdminLayout>
      <div className="mb-8">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-blue-600">
          Owner Panel
        </p>
        <h1 className="mt-2 text-5xl font-black">Dashboard</h1>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {menus.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              href={item.href}
              key={item.href}
              className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                <Icon size={22} />
              </div>

              <h2 className="text-2xl font-black">{item.name}</h2>
              <p className="mt-2 text-slate-500">{item.desc}</p>
            </Link>
          );
        })}
      </div>
    </AdminLayout>
  );
}