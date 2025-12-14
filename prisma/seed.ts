import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const prompts = [
        // Personal Values
        { text: 'What is the one principle you never compromise on, no matter the cost?', category: 'Personal Values', required: true },
        { text: 'Which of these do you prioritize most in life?', category: 'Personal Values', required: false },
        { text: 'If you had to teach a class on one thing, what would it be?', category: 'Personal Values', required: false },

        // Goals
        { text: 'What is your main professional goal for this year?', category: 'Goals', required: true },
        { text: 'How close do you feel to achieving your life\'s biggest dream (1-10)?', category: 'Goals', required: false },

        // Daily Reflections
        { text: 'What was the most productive part of your day today?', category: 'Daily Reflections', required: true },
        { text: 'Did you learn something new today?', category: 'Daily Reflections', required: false },

        // Personality
        { text: 'Do you prefer planning everything or going with the flow?', category: 'Personality', required: false },

        // Emotional Intelligence
        { text: 'How do you typically handle high-pressure situations?', category: 'Emotional Intelligence', required: true },

        // Relationships
        { text: 'Who is the most influential person in your life right now?', category: 'Relationships', required: false },
    ];

    for (const p of prompts) {
        await prisma.prompt.create({
            data: p,
        })
    }

    // Create a default user for local testing if not exists
    const defaultEmail = 'demo@example.com';
    const existingUser = await prisma.user.findUnique({ where: { email: defaultEmail } });

    if (!existingUser) {
        await prisma.user.create({
            data: {
                name: 'Demo User',
                email: defaultEmail,
                responses: {
                    create: [
                        {
                            prompt: { create: { text: 'Seed Question', category: 'Test', required: false } },
                            text: 'This is a test response',
                        }
                    ]
                }
            }
        });
        console.log('Created default user: demo@example.com');
    }

    console.log('Seed data inserted');
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
