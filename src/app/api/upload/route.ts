import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  const formData = await req.formData();
  const files = formData.getAll("files") as File[];
  const folder = String(formData.get("folder") || "general").replace(/[^a-zA-Z0-9-_]/g, "");
  const uploaded: string[] = [];
  for (const file of files) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
    await mkdir(uploadDir, { recursive: true });
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    await writeFile(path.join(uploadDir, filename), buffer);
    uploaded.push(`/uploads/${folder}/${filename}`);
  }
  return NextResponse.json({ files: uploaded });
}
