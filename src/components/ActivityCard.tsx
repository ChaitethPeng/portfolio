"use client";

import { useState } from "react";
import Image from "next/image";
import { CalendarDays, ArrowUpRight, Users, X } from "lucide-react";
import { ChevronDown } from "lucide-react";

function parseImages(json?: string | null) {
  try {
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
}

function getBadgeColor(type: string) {
  const t = type?.toLowerCase();

  if (t.includes("competition")) return "bg-orange-500 text-white";
  if (t.includes("teaching")) return "bg-blue-500 text-white";
  if (t.includes("exhibition")) return "bg-green-500 text-white";
  if (t.includes("sport")) return "bg-sky-500 text-white";
  if (t.includes("social")) return "bg-pink-500 text-white";
  if (t.includes("fund")) return "bg-yellow-500 text-black";

  return "bg-purple-500 text-white";
}

export default function ActivityCard({ item }: { item: any }) {
  const [open, setOpen] = useState(false);

  const gallery = parseImages(item.albumImages);
  const cover = item.coverImage || gallery[0] || "/images/profile.png";
  const allImages = [cover, ...gallery.filter((img: string) => img !== cover)];

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="group cursor-pointer overflow-hidden rounded-[28px] bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
      >
        <div className="relative h-52 overflow-hidden">
          <Image
            src={cover}
            alt={item.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-110"
          />

          <div
            className={`absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-bold ${getBadgeColor(
              item.eventType
            )}`}
          >
            {item.eventType}
          </div>

          <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg">
            <ArrowUpRight size={18} />
          </div>
        </div>

        <div className="p-5">
          <div className="mb-3 flex items-center gap-2 text-sm text-neutral-500">
            <CalendarDays size={16} />
            {new Date(item.eventDate).toLocaleDateString()}
          </div>

          <h3 className="line-clamp-2 text-2xl font-black">{item.name}</h3>

          <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-600">
            {item.description}
          </p>

          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-neutral-500">
              <Users size={16} />
              {gallery.length} photo(s)
            </div>

            <span className="text-sm font-black">View →</span>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-5xl overflow-auto rounded-[2rem] bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <span
                  className={`rounded-full px-4 py-2 text-xs font-bold ${getBadgeColor(
                    item.eventType
                  )}`}
                >
                  {item.eventType}
                </span>

                <h2 className="mt-4 text-4xl font-black">{item.name}</h2>

                <p className="mt-2 text-sm text-neutral-500">
                  {new Date(item.eventDate).toLocaleDateString()} •{" "}
                  {item.address}
                </p>

                <p className="mt-4 max-w-3xl text-neutral-600">
                  {item.description}
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="rounded-full bg-neutral-100 p-3 hover:bg-neutral-200"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {allImages.map((img: string, i: number) => (
                <Image
                  key={`${img}-${i}`}
                  src={img}
                  alt={`${item.name} ${i + 1}`}
                  width={700}
                  height={500}
                  className="h-56 w-full rounded-2xl object-cover"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}