"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Code2, FileText, X } from "lucide-react";

import {
  FaFilePdf,
  FaFileWord,
  FaFileExcel,
  FaFilePowerpoint,
  FaFileArchive,
  FaFileAlt,
  FaJava,
  FaPython,
} from "react-icons/fa";

import { SiCplusplus } from "react-icons/si";

const defaultCategories = [
  "All",
  "Programming Language",
  "Java",
  "Spring Boot",
  "React.js",
  "Next.js",
  "Python",
  "Data Analytics",
  "Database",
  "UI/UX",
  "Other",
];

function CategoryIcon({ category }: { category: string }) {
  const c = category?.toLowerCase();

  let icon = "/icons/lesson.png";

  if (c.includes("python")) icon = "/icons/python.png";
  else if (c.includes("java")) icon = "/icons/java.png";
  else if (c.includes("spring")) icon = "/icons/springboot.png";
  else if (c.includes("react")) icon = "/icons/react.png";
  else if (c.includes("next")) icon = "/icons/nextjs.png";
  else if (c.includes("database")) icon = "/icons/database.png";
  else if (c.includes("data")) icon = "/icons/analytics.png";
  else if (c.includes("ui")) icon = "/icons/uiux.png";

  return (
    <Image
      src={icon}
      alt={category || "Lesson"}
      width={34}
      height={34}
      className="object-contain"
    />
  );
}

function getOriginalFileName(url: string) {
  const name = url.split("/").pop() || "Lesson file";
  return name.replace(/^\d+-/, "");
}

function getFileIcon(url: string) {
  const ext = url.split(".").pop()?.toLowerCase();

  switch (ext) {
    case "pdf":
      return <FaFilePdf className="text-red-500" size={26} />;

    case "doc":
    case "docx":
      return <FaFileWord className="text-blue-600" size={26} />;

    case "xls":
    case "xlsx":
    case "csv":
      return <FaFileExcel className="text-green-600" size={26} />;

    case "ppt":
    case "pptx":
      return <FaFilePowerpoint className="text-orange-500" size={26} />;

    case "zip":
    case "rar":
      return <FaFileArchive className="text-yellow-600" size={26} />;

    case "java":
      return <FaJava className="text-red-500" size={26} />;

    case "py":
      return <FaPython className="text-blue-500" size={26} />;

    case "cpp":
    case "cc":
    case "cxx":
      return <SiCplusplus className="text-blue-700" size={26} />;

    case "txt":
      return <FaFileAlt className="text-gray-500" size={26} />;

    default:
      return <FaFileAlt className="text-gray-500" size={26} />;
  }
}

export default function LessonsSection({ lessons }: { lessons: any[] }) {
  const [filter, setFilter] = useState("All");
  const [selectedLesson, setSelectedLesson] = useState<any | null>(null);

  const dbCategories = Array.from(
    new Set(lessons.map((l) => l.category).filter(Boolean)),
  );

  const categories = Array.from(
    new Set([...defaultCategories, ...dbCategories]),
  );

  const filteredLessons =
    filter === "All"
      ? lessons
      : lessons.filter((lesson) => lesson.category === filter);

  return (
    <section id="lessons" className="section">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-500">
            Knowledge Sharing
          </p>
          <h2 className="text-5xl font-black">/Lessons</h2>
        </div>

        <div className="relative">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="min-w-[260px] appearance-none rounded-full border border-white/60 bg-white/90 py-4 pl-6 pr-16 text-base font-bold shadow-lg outline-none backdrop-blur transition hover:shadow-xl"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <div className="pointer-events-none absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-100">
            <ChevronDown size={18} />
          </div>
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition ${
              filter === cat
                ? "bg-black text-white shadow"
                : "bg-white text-black hover:bg-black hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {filteredLessons.map((lesson) => (
          <button
            key={lesson.id}
            onClick={() => setSelectedLesson(lesson)}
            className="rounded-[1.5rem] bg-white/90 p-5 text-left shadow-md backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                <CategoryIcon category={lesson.category} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-lg font-black">
                  {lesson.subject}
                </h3>

                <p className="text-xs text-neutral-500">{lesson.category}</p>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-600">
                  {lesson.description}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-neutral-500">
                    <FaFileAlt size={15} />
                    <span>{lesson.files?.length || 0} files</span>
                  </div>

                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold">
                    Open
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[88vh] w-full max-w-3xl overflow-auto rounded-[1.5rem] bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow">
                  <CategoryIcon category={selectedLesson.category} />
                </div>

                <div>
                  <p className="text-xs font-bold text-neutral-500">
                    {selectedLesson.category}
                  </p>
                  <h2 className="text-3xl font-black">
                    {selectedLesson.subject}
                  </h2>
                </div>
              </div>

              <button
                onClick={() => setSelectedLesson(null)}
                className="rounded-full bg-neutral-100 p-2 hover:bg-neutral-200"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mb-5 text-sm leading-6 text-neutral-600">
              {selectedLesson.description}
            </p>

            {selectedLesson.files?.length > 0 && (
              <div className="grid gap-3">
                {selectedLesson.files.map((file: any) => (
                  <div key={file.id} className="rounded-2xl bg-neutral-100 p-4">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm border border-neutral-200">
                          {getFileIcon(file.fileUrl)}
                        </div>

                        <div>
                          <h4 className="font-black">
                            {file.name || getOriginalFileName(file.fileUrl)}
                          </h4>

                          {file.description && (
                            <p className="mt-1 text-sm text-neutral-600">
                              {file.description}
                            </p>
                          )}

                          <p className="mt-1 text-xs text-neutral-400">
                            {getOriginalFileName(file.fileUrl)}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <a
                          href={file.fileUrl}
                          target="_blank"
                          className="rounded-full bg-white px-4 py-2 text-xs font-bold"
                        >
                          Preview
                        </a>

                        <a
                          href={file.fileUrl}
                          download
                          className="rounded-full bg-black px-4 py-2 text-xs font-bold text-white"
                        >
                          Download
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedLesson.code && (
              <div className="mt-5 overflow-hidden rounded-2xl bg-neutral-950">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-sm text-white">
                  <Code2 size={16} />
                  <span className="font-bold">Code Example</span>
                </div>

                <pre className="max-h-60 overflow-auto p-4 text-xs text-green-300">
                  <code>{selectedLesson.code}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
