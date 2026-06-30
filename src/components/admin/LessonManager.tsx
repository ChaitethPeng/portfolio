"use client";

import { useEffect, useState } from "react";
import FileUpload from "./FileUpload";
import Image from "next/image";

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
      alt={category}
      width={36}
      height={36}
      className="object-contain"
    />
  );
}

const lessonCategories = [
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

const emptyForm = {
  subject: "",
  category: "",
  description: "",
  code: "",
  files: [] as any[],
};

export default function LessonManager() {
  const [lessons, setLessons] = useState<any[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);

  async function load() {
    const res = await fetch("/api/lessons");
    const data = await res.json();
    setLessons(data);
  }

  useEffect(() => {
    load();
  }, []);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function addFile(url: string) {
    setForm((prev) => ({
      ...prev,
      files: [
        ...prev.files,
        {
          name: "",
          description: "",
          fileUrl: url,
        },
      ],
    }));
  }

  function updateFile(index: number, key: string, value: string) {
    const files = [...form.files];
    files[index] = {
      ...files[index],
      [key]: value,
    };
    setForm({ ...form, files });
  }

  function removeFile(index: number) {
    setForm({
      ...form,
      files: form.files.filter((_, i) => i !== index),
    });
  }

  function editLesson(lesson: any) {
    setEditingId(lesson.id);

    setForm({
      subject: lesson.subject || "",
      category: lesson.category || "",
      description: lesson.description || "",
      code: lesson.code || "",
      files:
        lesson.files?.map((file: any) => ({
          name: file.name || "",
          description: file.description || "",
          fileUrl: file.fileUrl || "",
        })) || [],
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteLesson(id: number) {
    if (!confirm("Delete this lesson?")) return;

    await fetch("/api/lessons", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    if (editingId === id) resetForm();
    load();
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const body = editingId ? { ...form, id: editingId } : form;

    const res = await fetch("/api/lessons", {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      alert("Failed to save lesson");
      return;
    }

    resetForm();
    load();
  }

  return (
    <div>
      <h1 className="mb-6 text-4xl font-black">Lessons Share</h1>

      <form onSubmit={save} className="admin-card mb-8 grid gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">
            {editingId ? "Edit Lesson" : "Add New Lesson"}
          </h2>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full bg-neutral-200 px-5 py-2 font-bold"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label>
            <div className="label mb-1">Subject Name</div>
            <input
              className="input"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              required
            />
          </label>

          <label>
            <div className="label mb-1">Category</div>
            <select
              className="input"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            >
              <option value="">Select Category</option>
              {lessonCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label className="md:col-span-2">
            <div className="label mb-1">Description</div>
            <textarea
              className="input min-h-28"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />
          </label>

          <label className="md:col-span-2">
            <div className="label mb-1">Code Example</div>
            <textarea
              className="input min-h-40 font-mono"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              placeholder="Optional code example"
            />
          </label>
        </div>

        <div className="rounded-3xl border border-black/10 p-5">
          <h3 className="mb-3 text-lg font-bold">Lesson Files</h3>

          <FileUpload
            folder="lessons"
            multiple
            onUploaded={(urls) => {
              urls.forEach((url) => addFile(url));
            }}
          />

          <div className="mt-5 grid gap-4">
            {form.files.map((file, index) => (
              <div key={index} className="rounded-2xl bg-neutral-100 p-4">
                <input
                  className="input mb-3"
                  placeholder="File name"
                  value={file.name}
                  onChange={(e) => updateFile(index, "name", e.target.value)}
                />

                <textarea
                  className="input mb-3 min-h-20"
                  placeholder="File description"
                  value={file.description}
                  onChange={(e) =>
                    updateFile(index, "description", e.target.value)
                  }
                />

                <input
                  className="input mb-3"
                  placeholder="File URL"
                  value={file.fileUrl}
                  onChange={(e) => updateFile(index, "fileUrl", e.target.value)}
                />

                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="rounded-full bg-red-600 px-5 py-2 font-bold text-white"
                >
                  Remove File
                </button>
              </div>
            ))}
          </div>
        </div>

        <button className="w-fit rounded-full bg-black px-8 py-3 font-bold text-white">
          {editingId ? "Update Lesson" : "Create Lesson"}
        </button>
      </form>

      <div className="grid gap-4">
        {lessons.map((lesson) => (
          <div key={lesson.id} className="admin-card">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div>
                <h2 className="text-2xl font-black">{lesson.subject}</h2>
                <p className="font-bold text-neutral-500">{lesson.category}</p>
                <p className="mt-2 text-neutral-600">{lesson.description}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => editLesson(lesson)}
                  className="rounded-full bg-neutral-200 px-5 py-2 font-bold"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteLesson(lesson.id)}
                  className="rounded-full bg-red-600 px-5 py-2 font-bold text-white"
                >
                  Delete
                </button>
              </div>
            </div>

            {lesson.files?.length > 0 && (
              <div className="mt-4 grid gap-2">
                {lesson.files.map((file: any) => (
                  <a
                    key={file.id || file.fileUrl}
                    href={file.fileUrl}
                    target="_blank"
                    className="rounded-xl bg-neutral-100 p-3 font-bold"
                  >
                    {file.name || file.fileUrl}
                    {file.description && (
                      <span className="block text-sm font-normal text-neutral-500">
                        {file.description}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
