import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 text-foreground">
      <main className="max-w-4xl mx-auto px-6 py-16 sm:py-24">
        <section className="text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Find your path. Build your future.
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Get personalized career guidance based on your interests, skills, and goals. 
            Explore roles, assess your fit, and plan your next steps.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Link
              href="/assess"
              className="inline-flex items-center justify-center rounded-lg bg-foreground text-background font-medium px-6 py-3 hover:opacity-90 transition-opacity"
            >
              Start assessment
            </Link>
            <Link
              href="/explore"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 font-medium px-6 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Explore careers
            </Link>
          </div>
        </section>

        <section className="mt-20 grid sm:grid-cols-3 gap-6">
          {[
            { title: "Discover", desc: "Explore roles and industries that match your interests.", href: "/explore" },
            { title: "Assess", desc: "See how your skills align with different career paths.", href: "/assess" },
            { title: "Plan", desc: "Get a step-by-step plan to reach your goals.", href: "/paths" },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="block p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/30 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
            >
              <h2 className="font-semibold text-lg mb-2">{card.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">{card.desc}</p>
            </Link>
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 mt-16">
        <div className="max-w-4xl mx-auto px-6 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Career Guidance Platform — Preview
        </div>
      </footer>
    </div>
  );
}
