import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const data = await prisma.profile.findFirst({ orderBy: { id: "asc" } });
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const data = await prisma.profile.upsert({ where: { id: 1 }, create: { id: 1, ...body }, update: body });
  return NextResponse.json(data);
}
