"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import FileUpload from "./FileUpload";

type Field = {
  name: string;
  label: string;
  type?:
    | "text"
    | "textarea"
    | "date"
    | "number"
    | "checkbox"
    | "file"
    | "multi-file"
    | "select";
  options?: string[];
  min?: number;
  max?: number;
};

export default function CrudManager({
  title,
  api,
  fields,
  uploadFolder,
}: {
  title: string;
  api: string;
  fields: Field[];
  uploadFolder?: string;
}) {
  const empty = Object.fromEntries(
    fields.map((f) => [f.name, f.type === "checkbox" ? false : ""]),
  );

  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>(empty);
  const [editingId, setEditingId] = useState<number | null>(null);

  async function load() {
    const res = await fetch(api);
    setItems(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const body = editingId ? { ...form, id: editingId } : form;

    await fetch(api, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setForm(empty);
    setEditingId(null);
    load();
  }

  async function remove(id: number) {
    if (!confirm("Delete this item?")) return;

    await fetch(api, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    load();
  }

  function edit(item: any) {
    setEditingId(item.id);
    setForm({
      ...empty,
      ...item,
      eventDate: item.eventDate ? item.eventDate.slice(0, 10) : item.eventDate,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div>
      <h1 className="mb-6 text-4xl font-black">{title}</h1>

      <form onSubmit={save} className="admin-card mb-8 grid gap-4">
        <div className="text-xl font-bold">
          {editingId ? "Edit" : "Add New"}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {fields.map((field) => (
            <label
              key={field.name}
              className={field.type === "textarea" ? "md:col-span-2" : ""}
            >
              <div className="label mb-1">{field.label}</div>

              {field.type === "select" ? (
                <select
                  className="input"
                  value={form[field.name] || ""}
                  onChange={(e) =>
                    setForm({ ...form, [field.name]: e.target.value })
                  }
                >
                  <option value="">Select {field.label}</option>
                  {field.options?.map((op) => (
                    <option key={op} value={op}>
                      {op}
                    </option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea
                  className="input min-h-28"
                  value={form[field.name] || ""}
                  onChange={(e) =>
                    setForm({ ...form, [field.name]: e.target.value })
                  }
                />
              ) : field.type === "checkbox" ? (
                <input
                  type="checkbox"
                  checked={!!form[field.name]}
                  onChange={(e) =>
                    setForm({ ...form, [field.name]: e.target.checked })
                  }
                />
              ) : field.type === "file" || field.type === "multi-file" ? (
                <div className="grid gap-2">
                  <FileUpload
                    folder={uploadFolder || "general"}
                    multiple={field.type === "multi-file"}
                    onUploaded={(urls) =>
                      setForm({
                        ...form,
                        [field.name]:
                          field.type === "multi-file"
                            ? JSON.stringify(urls)
                            : urls[0],
                      })
                    }
                  />

                  {form[field.name] &&
                    field.type === "file" &&
                    form[field.name].startsWith("/") && (
                      <Image
                        src={form[field.name]}
                        alt="preview"
                        width={80}
                        height={80}
                        className="h-20 w-20 rounded-2xl border object-contain bg-white p-2"
                      />
                    )}

                  <input
                    className="input"
                    placeholder="Uploaded URL"
                    value={form[field.name] || ""}
                    onChange={(e) =>
                      setForm({ ...form, [field.name]: e.target.value })
                    }
                  />
                </div>
              ) : (
                <input
                  className="input"
                  type={field.type || "text"}
                  min={field.min}
                  max={field.max}
                  value={form[field.name] || ""}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      [field.name]:
                        field.type === "number"
                          ? Number(e.target.value)
                          : e.target.value,
                    })
                  }
                />
              )}
            </label>
          ))}
        </div>

        <button className="w-fit rounded-full bg-black px-8 py-3 font-bold text-white">
          {editingId ? "Update" : "Create"}
        </button>
      </form>

      <div className="grid gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="admin-card flex flex-col justify-between gap-4 md:flex-row md:items-center"
          >
            <div className="flex items-center gap-4">
              {item.icon && item.icon.startsWith("/") && (
                <Image
                  src={item.icon}
                  alt={item.name || "icon"}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-2xl bg-white object-contain p-2"
                />
              )}

              <div>
                <div className="text-xl font-black">
                  {item.name ||
                    item.title ||
                    item.school ||
                    item.company ||
                    item.subject ||
                    item.email}
                </div>

                {item.eventType && (
                  <span className="mt-2 inline-block rounded-full bg-black px-3 py-1 text-xs font-bold text-white">
                    {item.eventType}
                  </span>
                )}

                <p className="mt-1 line-clamp-2 text-neutral-600">
                  {item.description ||
                    item.bio ||
                    item.category ||
                    item.position ||
                    item.degree}
                </p>

                {item.level && (
                  <p className="mt-1 text-sm font-bold">Level: {item.level}%</p>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => edit(item)}
                className="rounded-full bg-neutral-200 px-5 py-2 font-bold"
              >
                Edit
              </button>

              <button
                onClick={() => remove(item.id)}
                className="rounded-full bg-red-600 px-5 py-2 font-bold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
