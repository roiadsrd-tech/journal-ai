import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export async function POST(request: NextRequest) {
    try {
        const { message, context, history } = await request.json();

        const systemPrompt = context
            ? `You are a helpful AI assistant. You have access to the user's personal context to provide personalized advice and insights. Be warm, supportive, and insightful.

User Context:
${context}

Use this context to personalize your responses, but don't explicitly mention that you're using stored information unless relevant. Be natural and conversational.`
            : `You are a helpful AI assistant. Be warm, supportive, and insightful in your responses.`;

        const messages: { role: 'system' | 'user' | 'assistant'; content: string }[] = [
            { role: 'system', content: systemPrompt },
            ...history.map((msg: Message) => ({
                role: msg.role as 'user' | 'assistant',
                content: msg.content,
            })),
            { role: 'user', content: message },
        ];

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages,
            max_tokens: 1000,
            temperature: 0.7,
        });

        const responseMessage = completion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.';

        return NextResponse.json({ message: responseMessage });
    } catch (error) {
        console.error('Chat API Error:', error);
        return NextResponse.json(
            { error: 'Failed to process chat request' },
            { status: 500 }
        );
    }
}
