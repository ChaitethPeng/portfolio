import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const lessons = await prisma.lesson.findMany({
    orderBy: { id: "desc" },
    include: { files: true },
  });

  return NextResponse.json(lessons);
}

export async function POST(req: Request) {
  const body = await req.json();

  const lesson = await prisma.lesson.create({
    data: {
      subject: body.subject,
      category: body.category,
      description: body.description,
      code: body.code,
      files: {
        create: body.files?.map((file: any) => ({
          name: file.name,
          description: file.description,
          fileUrl: file.fileUrl,
        })) || [],
      },
    },
    include: { files: true },
  });

  return NextResponse.json(lesson);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const id = Number(body.id);

  await prisma.lessonFile.deleteMany({
    where: { lessonId: id },
  });

  const lesson = await prisma.lesson.update({
    where: { id },
    data: {
      subject: body.subject,
      category: body.category,
      description: body.description,
      code: body.code,
      files: {
        create: body.files?.map((file: any) => ({
          name: file.name,
          description: file.description,
          fileUrl: file.fileUrl,
        })) || [],
      },
    },
    include: { files: true },
  });

  return NextResponse.json(lesson);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  await prisma.lesson.delete({
    where: { id: Number(id) },
  });

  return NextResponse.json({ success: true });
}