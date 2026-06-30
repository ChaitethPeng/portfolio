import Link from "next/link";

const links = [
  ["Dashboard", "/admin/dashboard"],
  ["Activities", "/admin/activities"],
  ["Study", "/admin/study"],
  ["Profile", "/admin/profile"],
  ["Experience", "/admin/experience"],
  ["Skills", "/admin/skills"],
  ["Projects", "/admin/projects"],
  ["Lessons", "/admin/lessons"],
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-neutral-100">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 bg-black p-6 text-white md:block">
        <h1 className="text-2xl font-black">Portfolio CMS</h1>
        <p className="mt-1 text-sm text-white/50">Owner dashboard</p>
        <nav className="mt-8 grid gap-2">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-2xl px-4 py-3 hover:bg-white/10">{label}</Link>
          ))}
        </nav>
      </aside>
      <section className="p-5 md:ml-72 md:p-10">{children}</section>
    </main>
  );
}
