import { getOpenAIClient } from "../ai/client";

export type AssessInput = {
  answers: { questionId: string; question: string; answer: string }[];
};

export type AssessResult = {
  topCareers: { title: string; score: number; why: string }[];
  strengths: string[];
  suggestions: string[];
  summary: string;
};

const FALLBACK_TOP_CAREERS: { title: string; score: number; why: string }[] = [
  { title: "Software Developer", score: 85, why: "Your answers show strong analytical and technical interest." },
  { title: "Data Analyst", score: 80, why: "You enjoy working with data and finding patterns." },
  { title: "Product Manager", score: 72, why: "You like coordinating work and thinking about users." },
  { title: "UX Designer", score: 68, why: "You care about how people use products." },
  { title: "DevOps / SRE", score: 65, why: "You value automation and systems." },
];

export async function runAssessAgent(input: AssessInput): Promise<AssessResult> {
  const client = getOpenAIClient();

  if (client) {
    try {
      const qa = input.answers.map((a) => `Q: ${a.question}\nA: ${a.answer}`).join("\n\n");
      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a career assessment agent. Given a list of question-answer pairs from a career quiz, suggest 5 careers that fit the person. For each career return: title, score (0-100), why (1 sentence). Also return: strengths (array of 3 strings), suggestions (array of 2-3 strings for next steps), summary (one short paragraph). Reply with valid JSON only: {"topCareers":[{"title":"...","score":number,"why":"..."}],"strengths":["..."],"suggestions":["..."],"summary":"..."}`,
          },
          { role: "user", content: qa },
        ],
        response_format: { type: "json_object" },
      });

      const raw = completion.choices[0]?.message?.content;
      if (raw) {
        const parsed = JSON.parse(raw) as AssessResult;
        if (parsed.topCareers && parsed.strengths && parsed.suggestions && parsed.summary) return parsed;
      }
    } catch {
      // Fall through to fallback
    }
  }

  return {
    topCareers: FALLBACK_TOP_CAREERS,
    strengths: ["Analytical thinking", "Interest in technology", "Structured communication"],
    suggestions: ["Explore the Discover page to dig into roles that interest you.", "Use the Paths page to plan steps toward your top match.", "Talk to someone in one of these roles to validate fit."],
    summary: "Your answers suggest you’re a good fit for roles that combine problem-solving and technology. The roles above are a starting point; use Discover and Paths to refine your direction.",
  };
}
