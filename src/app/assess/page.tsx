"use client";

import Link from "next/link";
import { useState } from "react";
import { ASSESS_QUESTIONS } from "@/lib/assess-questions";

type Career = { title: string; score: number; why: string };

export default function AssessPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    topCareers: Career[];
    strengths: string[];
    suggestions: string[];
    summary: string;
  } | null>(null);

  const allAnswered = ASSESS_QUESTIONS.every((q) => answers[q.id]?.trim());

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const payload = ASSESS_QUESTIONS.map((q) => ({
        questionId: q.id,
        question: q.question,
        answer: answers[q.id] ?? "",
      }));
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "assess", answers: payload }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setResult({
        topCareers: data.topCareers,
        strengths: data.strengths,
        suggestions: data.suggestions,
        summary: data.summary,
      });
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
        <h1 className="text-3xl font-bold mb-2">Career assessment</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Answer a few questions. Our AI agent will suggest careers that fit your style and goals.
        </p>

        {!result ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            {ASSESS_QUESTIONS.map((q) => (
              <div key={q.id}>
                <label htmlFor={q.id} className="block text-sm font-medium mb-1">
                  {q.question}
                </label>
                <textarea
                  id={q.id}
                  value={answers[q.id] ?? ""}
                  onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                  placeholder="Your answer..."
                  rows={2}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-foreground placeholder:text-slate-400"
                />
              </div>
            ))}
            <button
              type="submit"
              disabled={loading || !allAnswered}
              className="rounded-lg bg-foreground text-background font-medium px-6 py-2.5 hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Analyzing…" : "See my career fit"}
            </button>
          </form>
        ) : (
          <section className="space-y-8">
            <p className="text-slate-600 dark:text-slate-400">{result.summary}</p>

            <div>
              <h2 className="font-semibold text-lg mb-3">Top career matches</h2>
              <div className="grid gap-3">
                {result.topCareers.map((c) => (
                  <div
                    key={c.title}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50"
                  >
                    <div className="flex justify-between items-center gap-2">
                      <span className="font-medium">{c.title}</span>
                      <span className="text-sm text-slate-500">Score: {c.score}</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{c.why}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-semibold text-lg mb-2">Your strengths</h2>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1">
                {result.strengths.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-semibold text-lg mb-2">Next steps</h2>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1">
                {result.suggestions.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                setResult(null);
                setAnswers({});
              }}
              className="rounded-lg border border-slate-300 dark:border-slate-600 font-medium px-6 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Retake assessment
            </button>
          </section>
        )}

        {error && (
          <div className="mt-6 p-4 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200">
            {error}
          </div>
        )}
      </main>
    </div>
  );
}
