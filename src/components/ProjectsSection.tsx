"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, GitBranch, Images, X } from "lucide-react";

function parseImages(json?: string | null) {
  try {
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
}

export default function ProjectsSection({ projects }: { projects: any[] }) {
  const [openImages, setOpenImages] = useState<string[] | null>(null);

  return (
    <section id="projects" className="section">
      <h2 className="mb-8 text-5xl font-black">/Projects</h2>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => {
          const gallery = parseImages(p.images);
          const previewImages = gallery.length ? gallery : p.image ? [p.image] : [];

          return (
            <div
              key={p.id}
              className="overflow-hidden rounded-[1.75rem] bg-white/90 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              {p.image && (
                <Image
                  src={p.image}
                  alt={p.title}
                  width={900}
                  height={520}
                  className="h-44 w-full object-cover"
                />
              )}

              <div className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold">
                    Project
                  </span>

                  <button
                    onClick={() => setOpenImages(previewImages)}
                    className="flex items-center gap-1 rounded-full bg-black px-3 py-1 text-xs font-bold text-white"
                  >
                    <Images size={14} />
                    {previewImages.length}
                  </button>
                </div>

                <h3 className="text-2xl font-black">{p.title}</h3>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-neutral-600">
                  {p.description}
                </p>

                <p className="mt-3 line-clamp-1 text-xs font-bold text-neutral-500">
                  {p.techStack}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-bold text-white"
                    >
                      <GitBranch size={15} /> GitHub
                    </a>
                  )}

                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-bold"
                    >
                      <ExternalLink size={15} /> Demo
                    </a>
                  )}

                  {previewImages.length > 0 && (
                    <button
                      onClick={() => setOpenImages(previewImages)}
                      className="rounded-full bg-neutral-200 px-4 py-2 text-xs font-bold"
                    >
                      Gallery
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {openImages && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-h-[88vh] w-full max-w-5xl overflow-auto rounded-[1.5rem] bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-2xl font-black">Project Gallery</h3>
              <button
                onClick={() => setOpenImages(null)}
                className="rounded-full bg-neutral-100 p-2"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {openImages.map((img, i) => (
                <Image
                  key={i}
                  src={img}
                  alt="project gallery"
                  width={900}
                  height={700}
                  className="h-64 w-full rounded-2xl object-cover"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}