import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signToken } from "@/lib/auth";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const owner = await prisma.owner.findUnique({ where: { email } });
  if (!owner) return NextResponse.json({ message: "Invalid email" }, { status: 401 });
  const valid = await bcrypt.compare(password, owner.password);
  if (!valid) return NextResponse.json({ message: "Invalid password" }, { status: 401 });
  const token = signToken({ id: owner.id, email: owner.email });
  const res = NextResponse.json({ message: "Login success" });
  res.cookies.set("owner_token", token, { httpOnly: true, path: "/", maxAge: 60 * 60 * 24 * 7 });
  return res;
}
