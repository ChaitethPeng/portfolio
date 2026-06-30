import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type ModelName = "activity" | "study" | "profile" | "experience" | "skill" | "project" | "lesson";

export function makeCrud(model: ModelName) {
  const db = (prisma as any)[model];
  return {
    async GET() {
      const data = await db.findMany({ orderBy: { id: "desc" } });
      return NextResponse.json(data);
    },
    async POST(req: Request) {
      const body = await req.json();
      if (body.eventDate) body.eventDate = new Date(body.eventDate);
      const data = await db.create({ data: body });
      return NextResponse.json(data);
    },
    async PUT(req: Request) {
      const { id, ...body } = await req.json();
      if (body.eventDate) body.eventDate = new Date(body.eventDate);
      const data = await db.update({ where: { id: Number(id) }, data: body });
      return NextResponse.json(data);
    },
    async DELETE(req: Request) {
      const { id } = await req.json();
      await db.delete({ where: { id: Number(id) } });
      return NextResponse.json({ success: true });
    },
  };
}
