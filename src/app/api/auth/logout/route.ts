import { NextResponse } from "next/server";
export async function POST() {
  const res = NextResponse.json({ message: "Logout success" });
  res.cookies.set("owner_token", "", { path: "/", maxAge: 0 });
  return res;
}
