"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("pengchhaitith@gmail.com");
  const [password, setPassword] = useState("123456");
  async function login(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    if (res.ok) router.push("/admin/dashboard"); else alert("Login failed");
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-grid p-6">
      <form onSubmit={login} className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-soft">
        <h1 className="text-4xl font-black">Owner Login</h1>
        <p className="mb-6 mt-2 text-neutral-500">Manage portfolio content.</p>
        <input className="input mb-4" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="input mb-6" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full rounded-full bg-black p-4 font-bold text-white">Login</button>
      </form>
    </main>
  );
}
