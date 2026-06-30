"use client";

import { useState } from "react";
import ActivityCard from "@/components/ActivityCard";
import { ChevronDown } from "lucide-react";

const activityTypes = [
  "All",
  "Competition",
  "Seminars and workshops",
  "Exhibition",
  "Social and personal events",
  "Teaching",
  "Anniversaries",
  "Fundraisers",
  "Sport",
  "Entertainment and cultural events",
  "Others",
];

export default function ActivitiesSection({
  activities,
}: {
  activities: any[];
}) {
  const [filter, setFilter] = useState("All");

  const filteredActivities =
    filter === "All"
      ? activities
      : activities.filter((item) => item.eventType === filter);

  return (
    <section id="activities" className="section">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-500">
            Activities Album
          </p>

          <h2 className="text-5xl font-black">/Activities</h2>
        </div>

       <div className="relative">
  <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
    className="
      min-w-[320px]
      appearance-none
      rounded-full
      border
      border-white/60
      bg-white/90
      py-4
      pl-6
      pr-16
      text-base
      font-bold
      shadow-lg
      backdrop-blur
      outline-none
      transition-all
      duration-300
      hover:shadow-xl
      focus:ring-2
      focus:ring-black/10
    "
  >
    {activityTypes.map((type) => (
      <option key={type} value={type}>
        {type}
      </option>
    ))}
  </select>

  <div className="pointer-events-none absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-100">
    <ChevronDown size={18} className="text-neutral-600" />
  </div>
</div>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {activityTypes.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 ${
              filter === type
                ? "bg-black text-white shadow-lg"
                : "bg-white text-black hover:bg-black hover:text-white"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* 4 cards per row */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {filteredActivities.map((item) => (
          <ActivityCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
