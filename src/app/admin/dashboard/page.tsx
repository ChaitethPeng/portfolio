import AdminLayout from "@/components/admin/AdminLayout";
import Link from "next/link";

const menus = [
  ["Activities", "/admin/activities", "Event, album and social activities"],
  ["Study", "/admin/study", "School, university, certificates"],
  ["Profile", "/admin/profile", "Bio, contact and photo"],
  ["Experience", "/admin/experience", "Work history and current job"],
  ["Skills", "/admin/skills", "Add, edit and delete skills"],
  ["Projects", "/admin/projects", "Portfolio project cards"],
  ["Lessons", "/admin/lessons", "Share lesson files and code"],
];
export default function DashboardPage() {
  return <AdminLayout><h1 className="mb-8 text-4xl font-black">Dashboard</h1><div className="grid gap-5 md:grid-cols-3">{menus.map(([name, href, desc]) => <Link href={href} key={href} className="admin-card transition hover:-translate-y-1"><h2 className="text-2xl font-black">{name}</h2><p className="mt-2 text-neutral-500">{desc}</p></Link>)}</div></AdminLayout>;
}
