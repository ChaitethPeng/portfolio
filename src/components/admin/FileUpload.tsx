"use client";

export default function FileUpload({ folder, multiple, onUploaded }: { folder: string; multiple?: boolean; onUploaded: (urls: string[]) => void }) {
  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files?.length) return;
    const formData = new FormData();
    Array.from(files).forEach((file) => formData.append("files", file));
    formData.append("folder", folder);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    onUploaded(data.files || []);
  }
  return <input className="input" type="file" multiple={multiple} onChange={handleUpload} />;
}
