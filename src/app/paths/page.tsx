"use client";

import Link from "next/link";
import { useState } from "react";

type Step = { order: number; title: string; description: string; timeframe?: string };

export default function PathsPage() {
  const [goalRole, setGoalRole] = useState("");
  const [currentState, setCurrentState] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ goal: string; steps: Step[]; summary: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "paths",
          goalRole: goalRole.trim(),
          currentState: currentState.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setResult({ goal: data.goal, steps: data.steps, summary: data.summary });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 text-foreground">
      <main className="max-w-4xl mx-auto px-6 py-12">
        <Link
          href="/"
          className="inline-block text-sm text-slate-600 dark:text-slate-400 hover:text-foreground mb-8"
        >
          ← Back to home
        </Link>
        <h1 className="text-3xl font-bold mb-2">Career paths</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Tell us your target role and where you are now. Our AI agent will suggest a step-by-step plan.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 mb-10">
          <div>
            <label htmlFor="goalRole" className="block text-sm font-medium mb-1">
              Goal role (e.g. Software Developer, Data Analyst)
            </label>
            <input
              id="goalRole"
              type="text"
              value={goalRole}
              onChange={(e) => setGoalRole(e.target.value)}
              placeholder="What role do you want?"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-foreground placeholder:text-slate-400"
            />
          </div>
          <div>
            <label htmlFor="currentState" className="block text-sm font-medium mb-1">
              Current situation (e.g. student, career switcher, 2 years in support)
            </label>
            <input
              id="currentState"
              type="text"
              value={currentState}
              onChange={(e) => setCurrentState(e.target.value)}
              placeholder="Where are you now?"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-foreground placeholder:text-slate-400"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-foreground text-background font-medium px-6 py-2.5 hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Building your path…" : "Get my path"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200">
            {error}
          </div>
        )}

        {result && (
          <section className="space-y-6">
            <h2 className="text-xl font-semibold">Path to: {result.goal}</h2>
            <p className="text-slate-600 dark:text-slate-400">{result.summary}</p>
            <ol className="space-y-4">
              {result.steps
                .sort((a, b) => a.order - b.order)
                .map((step) => (
                  <li
                    key={step.order}
                    className="flex gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50"
                  >
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-medium">
                      {step.order}
                    </span>
                    <div>
                      <h3 className="font-medium">{step.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                        {step.description}
                      </p>
                      {step.timeframe && (
                        <p className="text-xs text-slate-500 mt-1">Rough timeframe: {step.timeframe}</p>
                      )}
                    </div>
                  </li>
                ))}
            </ol>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="rounded-lg border border-slate-300 dark:border-slate-600 font-medium px-6 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Plan another path
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
