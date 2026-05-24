export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-emerald-400">
            Dashboard Platform
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            Manage your business with clarity.
          </h1>

          <p className="mt-6 text-lg text-zinc-400">
            Track analytics, monitor growth, and organize
            everything from one powerful dashboard.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-black transition hover:bg-emerald-400">
              Get Started
            </button>

            <button className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold transition hover:bg-zinc-900">
              Learn More
            </button>
          </div>
        </div>
      </div>

      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
    </section>
  )
}