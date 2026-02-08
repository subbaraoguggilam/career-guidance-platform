import { NextResponse } from "next/server";
import { runAssessAgent } from "@/lib/agents/assess";
import { runDiscoverAgent } from "@/lib/agents/discover";
import { runPathsAgent } from "@/lib/agents/paths";

/**
 * Single OpenAI-backed API for the career guidance platform.
 * All AI features (assess, discover, paths) go through this route.
 * Uses one OpenAI client (OPENAI_API_KEY) in lib/ai/client.ts.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const action = typeof body.action === "string" ? body.action : "";

    switch (action) {
      case "assess": {
        const answers = Array.isArray(body.answers) ? body.answers : [];
        const valid = answers.filter(
          (a: unknown) =>
            a &&
            typeof a === "object" &&
            "questionId" in a &&
            "question" in a &&
            "answer" in a
        );
        const result = await runAssessAgent({
          answers: valid.map(
            (a: { questionId: string; question: string; answer: string }) => ({
              questionId: String(a.questionId),
              question: String(a.question),
              answer: String(a.answer),
            })
          ),
        });
        return NextResponse.json(result);
      }

      case "discover": {
        const interests = typeof body.interests === "string" ? body.interests : "";
        const skills = typeof body.skills === "string" ? body.skills : "";
        const result = await runDiscoverAgent({ interests, skills });
        return NextResponse.json(result);
      }

      case "paths": {
        const goalRole = typeof body.goalRole === "string" ? body.goalRole : "";
        const currentState =
          typeof body.currentState === "string" ? body.currentState : "";
        const result = await runPathsAgent({ goalRole, currentState });
        return NextResponse.json(result);
      }

      default:
        return NextResponse.json(
          { error: "Invalid action. Use: assess | discover | paths" },
          { status: 400 }
        );
    }
  } catch (e) {
    console.error("AI API error:", e);
    return NextResponse.json(
      { error: "AI request failed" },
      { status: 500 }
    );
  }
}
