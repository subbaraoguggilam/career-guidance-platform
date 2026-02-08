import { getOpenAIClient } from "../ai/client";

export type PathsInput = {
  goalRole: string;
  currentState: string; // e.g. "student", "career switcher", "early professional"
};

export type PathsResult = {
  goal: string;
  steps: { order: number; title: string; description: string; timeframe?: string }[];
  summary: string;
};

const FALLBACK_STEPS = [
  { order: 1, title: "Clarify your goal", description: "Define the exact role and level you’re aiming for (e.g. Junior Frontend Developer).", timeframe: "1–2 weeks" },
  { order: 2, title: "Audit current skills", description: "List what you already have and identify gaps vs. job descriptions.", timeframe: "1 week" },
  { order: 3, title: "Learn core skills", description: "Use courses, projects, or certifications to close the main gaps.", timeframe: "2–6 months" },
  { order: 4, title: "Build a portfolio", description: "Create 1–3 projects that demonstrate your ability in the target role.", timeframe: "1–3 months" },
  { order: 5, title: "Apply and iterate", description: "Apply to roles, use feedback to improve, and consider internships or contract work.", timeframe: "Ongoing" },
];

export async function runPathsAgent(input: PathsInput): Promise<PathsResult> {
  const client = getOpenAIClient();

  if (client) {
    try {
      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a career path agent. Given a goal role and the person's current state (e.g. student, career switcher), return a step-by-step plan. Reply with valid JSON only: {"goal":"target role","steps":[{"order":1,"title":"...","description":"...","timeframe":"..."}],"summary":"One short paragraph of encouragement and next step."}`,
          },
          {
            role: "user",
            content: `Goal role: ${input.goalRole}\nCurrent situation: ${input.currentState}`,
          },
        ],
        response_format: { type: "json_object" },
      });

      const raw = completion.choices[0]?.message?.content;
      if (raw) {
        const parsed = JSON.parse(raw) as PathsResult;
        if (parsed.goal && Array.isArray(parsed.steps) && parsed.summary) return parsed;
      }
    } catch {
      // Fall through to fallback
    }
  }

  return {
    goal: input.goalRole || "Your target role",
    steps: FALLBACK_STEPS,
    summary: `You’re working toward ${input.goalRole || "your goal"}. The steps above are a general roadmap; adjust timelines to your situation (${input.currentState || "your current stage"}). Start with step 1 and move forward at your own pace.`,
  };
}
