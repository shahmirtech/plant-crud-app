import { headers } from "next/headers"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import Hero from "../../components/hero"
import SignOutButton from "./sign-out"

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) redirect("/sign-in")

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
        <div>
          <h1 className="text-xl font-bold">
            Welcome, {session.user.email}
          </h1>
        </div>

        <SignOutButton />
      </div>

      <Hero />

      <section className="px-6 py-10">
        <h2 className="mb-6 text-2xl font-bold">
          Dashboard Overview
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-sm text-zinc-400">
              Revenue
            </h3>

            <p className="mt-2 text-3xl font-bold">
              $12,450
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-sm text-zinc-400">
              Users
            </h3>

            <p className="mt-2 text-3xl font-bold">
              2,340
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-sm text-zinc-400">
              Growth
            </h3>

            <p className="mt-2 text-3xl font-bold">
              +18%
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}