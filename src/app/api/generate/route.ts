import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { bookConcept, totalChapters, povCharacters, subplotCount, pacingPreference } = await req.json();
  const systemPrompt = `You are an expert fiction editor and plot architect. Generate a detailed, actionable chapter-by-chapter outline for the described book.

For each chapter, provide:
- Chapter number and title
- Point-of-view character
- What happens (3-5 key beats/scenes)
- How it connects to the main plot
- How it weaves in subplots (if applicable)
- The dramatic question it raises or answers
- Word count target (estimate based on pacing)

Also include:
- **Act Structure Breakdown** - Which chapters fall in which act
- **POV Distribution** - How POV is distributed across chapters
- **Subplot Integration Map** - When each subplot peaks
- **Pacing Notes** - Where to slow down for reflection, where to accelerate
- **Key Turning Points** - The major beats that shift the story
- **Foreshadowing Opportunities** - Plant seeds for payoffs later

Be specific, actionable, and write it as a working document a writer would actually use.`;
  const userPrompt = `Book Concept: ${bookConcept}, Total Chapters: ${totalChapters}, POV Characters: ${povCharacters || "Single POV"}, Subplots: ${subplotCount}, Pacing: ${pacingPreference}`;
  try {
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "system", content: systemPrompt }, { role: "user", content: userPrompt }],
      max_tokens: 2500, temperature: 0.8,
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
