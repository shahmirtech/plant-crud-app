"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
    const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();

    const res = await authClient.signUp.email({
      name,
      email,
      password,
     
    });
    if (res.error) {
      const msg = res.error.message ?? "Sign in failed";
      setError(msg);
      setLoading(false);
      return;
    }
    setLoading(false);
    router.push("/dashboard")
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <h1 className="text-3xl font-bold">Create Account</h1>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3"
            placeholder="Full Name"
            type="name"
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3"
            placeholder="Email"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3"
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button className="w-full rounded-lg bg-emerald-500 p-3 font-semibold text-black cursor-pointer">
            {loading ? "Loading.." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-400">
          Already have an account?{" "}
          <Link href="/sign-in" className="text-emerald-400">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
