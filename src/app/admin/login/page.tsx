"use client";
import { signIn } from "next-auth/react";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const res = await signIn("credentials", {
      username: fd.get("username"),
      password: fd.get("password"),
      redirect: false,
    });
    setLoading(false);
    if (res?.ok) {
      router.push("/admin");
    } else {
      setError("Invalid credentials.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#000" }}>
      <div className="w-full max-w-sm">
        <h1 className="font-display font-bold text-3xl text-[#f5f5f7] mb-8 text-center">Admin Login</h1>
        <form onSubmit={handleSubmit} className="grid gap-4">
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          <input name="username" placeholder="Username" required
            className="rounded-lg px-4 py-3 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
            style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.12)" }} />
          <input name="password" type="password" placeholder="Password" required
            className="rounded-lg px-4 py-3 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
            style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.12)" }} />
          <button type="submit" disabled={loading}
            className="py-3 rounded-full bg-[#5e9bff] text-black font-medium text-sm hover:bg-[#7ab0ff] transition-colors disabled:opacity-50">
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
