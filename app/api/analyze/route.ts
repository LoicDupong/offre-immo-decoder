// app/api/analyze/route.ts
import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { buildAnalysisPrompt } from "@/lib/prompts";
import { AnalysisResult } from "@/types/analysis";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { listing } = body;

    if (!listing || typeof listing !== "string" || listing.trim().length < 20) {
      return NextResponse.json(
        { error: "Listing text is too short or missing." },
        { status: 400 }
      );
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 1024,
      system: "You are a real estate investment analyst. Always respond with valid JSON only — no markdown, no code blocks, no explanation.",
      messages: [
        {
          role: "user",
          content: buildAnalysisPrompt(listing.trim()),
        },
      ],
    });

    const rawContent = message.content[0];
    if (rawContent.type !== "text") {
      throw new Error("Unexpected response type from Anthropic API");
    }

    // Strip markdown code blocks if the model wrapped the JSON anyway
    let text = rawContent.text.trim();
    if (text.startsWith("```")) {
      text = text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();
    }

    const analysis: AnalysisResult = JSON.parse(text);
    return NextResponse.json(analysis);
  } catch (err: unknown) {
    if (err instanceof SyntaxError) {
      return NextResponse.json(
        { error: "AI returned malformed JSON. Please try again." },
        { status: 502 }
      );
    }
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
