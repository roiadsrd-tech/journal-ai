import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

async function getUser(req: NextRequest) {
    // Simple auth for MVP: Header or Default
    const email = req.headers.get('x-user-email') || 'demo@example.com';
    return await prisma.user.findUnique({ where: { email } });
}

export async function GET(req: NextRequest) {
    try {
        const user = await getUser(req);
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const { searchParams } = new URL(req.url);
        const category = searchParams.get('category'); // Optional filter

        const responses = await prisma.response.findMany({
            where: {
                userId: user.id,
                prompt: category ? { category } : undefined,
            },
            include: {
                prompt: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return NextResponse.json(responses);
    } catch (error) {
        console.error('GET /responses error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const user = await getUser(req);
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const body = await req.json();
        const { promptId, text, mood, tags } = body;

        if (!promptId || !text) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const response = await prisma.response.create({
            data: {
                userId: user.id,
                promptId,
                text,
                mood: mood || null,
                tags: tags ? JSON.stringify(tags) : null,
            },
        });

        return NextResponse.json(response);
    } catch (error) {
        console.error('POST /responses error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
