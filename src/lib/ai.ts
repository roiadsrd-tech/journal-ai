import OpenAI from 'openai';
import { prisma } from './prisma';

// Configure OpenAI client
// If OPENAI_BASE_URL is set (e.g. for Groq), use it.
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.OPENAI_BASE_URL,
});

export interface AiCompletionOptions {
    model?: string;
    temperature?: number;
    response_format?: { type: 'json_object' | 'text' };
}

export const generateCompletion = async (
    systemPrompt: string,
    userPrompt: string,
    options: AiCompletionOptions = {},
    userId?: string
) => {
    // Use environment variable for model or default to a standard one
    const model = options.model || process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
    const temperature = options.temperature ?? 0.7;

    console.log('Using AI Model:', model);

    try {
        const completion = await openai.chat.completions.create({
            model,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt },
            ],
            temperature,
            response_format: options.response_format,
        });

        const output = completion.choices[0]?.message?.content || '';

        // Log to DB if userId is provided
        if (userId) {
            await prisma.aiLog.create({
                data: {
                    userId,
                    requestJson: JSON.stringify({ systemPrompt, userPrompt, options }),
                    responseJson: JSON.stringify(output),
                    model,
                    promptHash: Buffer.from(systemPrompt + userPrompt).toString('base64').substring(0, 32),
                },
            });
        }

        return output;
    } catch (error) {
        console.error('AI Completion API Error:', error);
        throw error;
    }
};
