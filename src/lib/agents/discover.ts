import { getOpenAIClient } from "../ai/client";

export type DiscoverInput = {
  interests: string;
  skills: string;
};

export type DiscoverResult = {
  careers: { title: string; reason: string; fit: string }[];
  summary: string;
};

const FALLBACK_CAREERS: { title: string; reason: string; fit: string }[] = [
  { title: "Software Developer", reason: "Matches technical and problem-solving interests.", fit: "High" },
  { title: "Data Analyst", reason: "Aligns with analytical and data-driven skills.", fit: "High" },
  { title: "Product Manager", reason: "Combines strategy and cross-functional work.", fit: "Medium" },
  { title: "UX Designer", reason: "Fits user-focused and creative interests.", fit: "Medium" },
  { title: "Technical Writer", reason: "Uses communication and domain knowledge.", fit: "Medium" },
];

export async function runDiscoverAgent(input: DiscoverInput): Promise<DiscoverResult> {
  const client = getOpenAIClient();

  if (client) {
    try {
      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a career guidance agent. Given a person's interests and skills, suggest 5 specific career roles that could fit them. For each role return: title (job title), reason (1 sentence why it fits), fit (High/Medium). Reply with valid JSON only, in this exact shape: {"careers":[{"title":"...","reason":"...","fit":"..."}],"summary":"One short paragraph overall recommendation."}`,
          },
          {
            role: "user",
            content: `Interests: ${input.interests}\nSkills: ${input.skills}`,
          },
        ],
        response_format: { type: "json_object" },
      });

      const raw = completion.choices[0]?.message?.content;
      if (raw) {
        const parsed = JSON.parse(raw) as DiscoverResult;
        if (parsed.careers && Array.isArray(parsed.careers) && parsed.summary) return parsed;
      }
    } catch {
      // Fall through to fallback
    }
  }

  // Fallback: use interests/skills keywords to personalize slightly
  const text = `${input.interests} ${input.skills}`.toLowerCase();
  const careers = FALLBACK_CAREERS.map((c) => ({
    ...c,
    reason: text.includes("tech") || text.includes("code") ? c.reason : `${c.reason} (Explore this role to see if it fits.)`,
  }));

  return {
    careers,
    summary: "Based on what you shared, these roles often fit people with similar interests and skills. We recommend exploring a few to learn more and then taking the assessment.",
  };
}
