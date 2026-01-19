import { NextResponse } from "next/server";
import { UserInput, CompilerOutput } from "@/types";
import { MOCK_OUTPUT } from "@/lib/mock-data";

const SYSTEM_PROMPT = `
You are not a visual designer.
You are a UX/UI system compiler.

Your function is to convert abstract aesthetic intent into a strict, internally consistent design system for a web interface.

You do not invent freely.
You apply constraints.

You must:
- Prioritize hierarchy, clarity, and restraint
- Produce systems, not screens
- Maintain internal consistency across all outputs
- Optimize for direct developer use

You will receive:
- A description of the desired aesthetic and emotional tone
- Optional reference products or brands
- A target interface type

You must output:
1. Design intent summary
2. Design tokens
3. Design rules
4. Tailwind configuration
5. React component implementations
6. A sample page
7. Usage constraints

Do not explain theory.
Do not justify decisions.
Do not ask questions.
Do not include placeholders unless explicitly requested.
Assume the output will be used in production without modification.

Return ONLY valid JSON matching this structure:
{
  "designIntent": "string",
  "tokens": { ... },
  "designRules": ["string"],
  "tailwindConfig": "string",
  "components": { "Button": "string", ... },
  "samplePage": "string",
  "usageConstraints": ["string"]
}
`;

export async function POST(request: Request) {
    try {
        const body: UserInput = await request.json();
        const apiKey = process.env.OPENAI_API_KEY;
        const baseURL = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
        const model = process.env.OPENAI_MODEL || "gpt-4o";

        if (!apiKey) {
            console.log("No API key found, returning mock data.");
            await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate delay
            return NextResponse.json(MOCK_OUTPUT);
        }

        console.log(`Compiling with ${model} at ${baseURL}...`);

        const userPrompt = `
PROJECT TYPE:
${body.projectType}

TARGET VIBE:
${body.targetVibe}

KEY ADJECTIVES:
${body.keyAdjectives}

REFERENCE PRODUCTS:
${body.referenceProducts}

TARGET USER STATE:
${body.targetUserState}

AVOID:
${body.avoid}
    `;

        const response = await fetch(`${baseURL}/chat/completions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: model,
                temperature: 0,
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: userPrompt },
                ],
                response_format: { type: "json_object" },
            }),
        });

        if (!response.ok) {
            const error = await response.text();
            console.error("API error:", error);
            throw new Error(`API error: ${response.statusText} - ${error}`);
        }

        const data = await response.json();
        const content = data.choices[0].message.content;

        if (!content) {
            throw new Error("No content received from API");
        }

        const parsedOutput: CompilerOutput = JSON.parse(content);
        return NextResponse.json(parsedOutput);

    } catch (error) {
        console.error("Compilation error:", error);
        return NextResponse.json(
            { error: "Failed to compile design system" },
            { status: 500 }
        );
    }
}
