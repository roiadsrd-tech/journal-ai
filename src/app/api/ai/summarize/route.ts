import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateCompletion } from '@/lib/ai';

async function getUser(req: NextRequest) {
    const email = req.headers.get('x-user-email') || 'demo@example.com';
    return await prisma.user.findUnique({ where: { email } });
}

export async function POST(req: NextRequest) {
    try {
        const user = await getUser(req);
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Get all user responses to generate the "Personal Context"
        const responses = await prisma.response.findMany({
            where: { userId: user.id },
            include: { prompt: true },
            orderBy: { createdAt: 'desc' },
            take: 50, // Context window limit
        });

        if (responses.length === 0) {
            return NextResponse.json({ summary: "Not enough data yet." });
        }

        const responsesText = responses.map(r => `Q: ${r.prompt.text} (${r.prompt.category})\nA: ${r.text}`).join('\n\n');

        const systemPrompt = `You are an expert psychological profiler and life coach. Your goal is to deeply understand the user based on their journal responses.
        Do NOT use generic categories. Identify the specific life domains that matter to THIS user (e.g., "Jiu-Jitsu", "Startup Life", "Fatherhood" instead of just "Hobbies" or "Work").
        Provide a detailed, data-backed analysis for each domain.`;

        const userPrompt = `Read these user responses and return a JSON object with the following structure:
{
  "one_liner": "A short, punchy identity statement.",
  "strengths": [{"name": "Strength Name", "score": 1-10, "evidence": "Why?"}],
  "life_domains": [
    {
      "name": "Domain Name (e.g. 'Deep Work', 'Marathon Training')",
      "description": "A detailed 2-3 sentence analysis of their current state, friction points, and desires in this specific area. Cite evidence from their answers."
    }
  ],
  "context_summary": "A coherent paragraph reflecting their current state, goals, and challenges."
}

Responses:
${responsesText}`;

        const completion = await generateCompletion(
            systemPrompt,
            userPrompt,
            { response_format: { type: 'json_object' } },
            user.id
        );

        // Parse JSON
        let summaryData;
        try {
            summaryData = JSON.parse(completion);
        } catch (e) {
            // Fallback if model didn't return valid JSON despite instruction
            console.error('Failed to parse AI response', completion);
            return NextResponse.json({ error: 'AI generation failed to format correctly' }, { status: 500 });
        }

        // Save summary to DB (optional, or just return)
        // For now, we return it to the frontend.

        return NextResponse.json(summaryData);

    } catch (error) {
        console.error('POST /ai/summarize error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
