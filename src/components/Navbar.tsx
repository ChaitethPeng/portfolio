"use client";

import Link from "next/link";

const navItems = [
  { label: "Study", href: "#study" },
  { label: "Experience", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Activities", href: "#activities" },
  { label: "Lessons", href: "#lessons" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-[5px] z-50 px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-[1.5rem] bg-white/90 px-6 py-4 shadow-lg backdrop-blur-xl">
        <Link href="/" className="text-lg font-black tracking-tight">
          PENG CHHAITITH
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-neutral-700 hover:text-black"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a></a>
      </nav>
    </header>
  );
}