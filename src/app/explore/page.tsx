"use client";

import Link from "next/link";
import { useState } from "react";

type Career = { title: string; reason: string; fit: string };

export default function ExplorePage() {
  const [interests, setInterests] = useState("");
  const [skills, setSkills] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ careers: Career[]; summary: string } | null>(null);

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
          action: "discover",
          interests: interests.trim(),
          skills: skills.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setResult({ careers: data.careers, summary: data.summary });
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
        <h1 className="text-3xl font-bold mb-2">Discover careers</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Share your interests and skills. Our AI agent will suggest roles that could fit you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 mb-10">
          <div>
            <label htmlFor="interests" className="block text-sm font-medium mb-1">
              Interests (e.g. problem-solving, design, data, teaching)
            </label>
            <textarea
              id="interests"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="What do you enjoy doing?"
              rows={3}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-foreground placeholder:text-slate-400"
            />
          </div>
          <div>
            <label htmlFor="skills" className="block text-sm font-medium mb-1">
              Skills (e.g. coding, writing, analysis, teamwork)
            </label>
            <textarea
              id="skills"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="What are you good at or learning?"
              rows={3}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-foreground placeholder:text-slate-400"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-foreground text-background font-medium px-6 py-2.5 hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Finding careers…" : "Get career suggestions"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200">
            {error}
          </div>
        )}

        {result && (
          <section className="space-y-6">
            <p className="text-slate-600 dark:text-slate-400">{result.summary}</p>
            <div className="grid gap-4">
              {result.careers.map((c) => (
                <div
                  key={c.title}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50"
                >
                  <div className="flex justify-between items-start gap-2">
                    <h2 className="font-semibold text-lg">{c.title}</h2>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-600">
                      {c.fit} fit
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{c.reason}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
