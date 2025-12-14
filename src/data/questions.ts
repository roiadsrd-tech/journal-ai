export type QuestionType = 'open_ended' | 'multiple_choice' | 'scale' | 'yes_no';

export interface Question {
    id: string;
    text: string;
    type: QuestionType;
    category: string;
    options?: string[]; // For multiple choice
}

export interface Response {
    id: string;
    questionId: string;
    answer: string | number;
    timestamp: string;
}

export interface UserProfile {
    streak: number;
    completeness: number;
    contextSummary: string;
    lastActiveDate: string;
}

export const QUESTIONS: Question[] = [
    // --- Personal Values & Principles ---
    { id: 'v1', text: 'What is the one principle you never compromise on, no matter the cost?', type: 'open_ended', category: 'Personal Values' },
    { id: 'v2', text: 'Which of these do you prioritize most in life?', type: 'multiple_choice', category: 'Personal Values', options: ['Freedom', 'Security', 'Community', 'Achievement', 'Knowledge'] },
    { id: 'v3', text: 'If you had to teach a class on one thing, what would it be?', type: 'open_ended', category: 'Personal Values' },
    { id: 'v4', text: 'What does "success" look like to you in one sentence?', type: 'open_ended', category: 'Personal Values' },
    { id: 'v5', text: 'To what extent does money motivate your decisions (1-10)?', type: 'scale', category: 'Personal Values' },
    { id: 'v6', text: 'Do you believe people are inherently good?', type: 'yes_no', category: 'Personal Values' },
    { id: 'v7', text: 'What is a belief you hold that most people disagree with?', type: 'open_ended', category: 'Personal Values' },
    { id: 'v8', text: 'Which virtue do you struggle with the most?', type: 'multiple_choice', category: 'Personal Values', options: ['Patience', 'Discipline', 'Humility', 'Courage', 'Generosity'] },
    { id: 'v9', text: 'Is it more important to be respected or liked?', type: 'multiple_choice', category: 'Personal Values', options: ['Respected', 'Liked'] },
    { id: 'v10', text: 'What role does spirituality or philosophy play in your life?', type: 'open_ended', category: 'Personal Values' },

    // --- Goals & Ambitions ---
    { id: 'g1', text: 'What is your main professional goal for this year?', type: 'open_ended', category: 'Goals' },
    { id: 'g2', text: 'How close do you feel to achieving your life\'s biggest dream (1-10)?', type: 'scale', category: 'Goals' },
    { id: 'g3', text: 'If you could start a business tomorrow, what problem would it solve?', type: 'open_ended', category: 'Goals' },
    { id: 'g4', text: 'What skill are you currently trying to master?', type: 'open_ended', category: 'Goals' },
    { id: 'g5', text: 'Do you prefer setting long-term goals or short-term milestones?', type: 'multiple_choice', category: 'Goals', options: ['Long-term vision', 'Short-term milestones', 'No strict goals'] },
    { id: 'g6', text: 'What is the biggest obstacle currently standing in your way?', type: 'open_ended', category: 'Goals' },
    { id: 'g7', text: 'Are you working in the field you want to be in for the next 10 years?', type: 'yes_no', category: 'Goals' },
    { id: 'g8', text: 'How much risk are you willing to take to achieve big rewards (1-10)?', type: 'scale', category: 'Goals' },
    { id: 'g9', text: 'What is a project you\'ve abandoned but still think about?', type: 'open_ended', category: 'Goals' },
    { id: 'g10', text: 'Where do you see yourself living in 5 years?', type: 'open_ended', category: 'Goals' },

    // --- Daily Reflections & Habits ---
    { id: 'd1', text: 'What was the most productive part of your day today?', type: 'open_ended', category: 'Daily Reflections' },
    { id: 'd2', text: 'Did you learn something new today?', type: 'yes_no', category: 'Daily Reflections' },
    { id: 'd3', text: 'Rate your energy level today (1-10).', type: 'scale', category: 'Daily Reflections' },
    { id: 'd4', text: 'What is one bad habit you are trying to break?', type: 'open_ended', category: 'Daily Reflections' },
    { id: 'd5', text: 'How do you typically start your mornings?', type: 'multiple_choice', category: 'Daily Reflections', options: ['Rushed', 'Meditative/Calm', 'Exercise', 'Checking phone immediately'] },
    { id: 'd6', text: 'What kept you up at night recently?', type: 'open_ended', category: 'Daily Reflections' },
    { id: 'd7', text: 'Did you help anyone today?', type: 'yes_no', category: 'Daily Reflections' },
    { id: 'd8', text: 'What consumed most of your time today?', type: 'open_ended', category: 'Daily Reflections' },
    { id: 'd9', text: 'How organized do you feel your life is right now (1-10)?', type: 'scale', category: 'Daily Reflections' },
    { id: 'd10', text: 'What is the best thing that happened to you this week?', type: 'open_ended', category: 'Daily Reflections' },

    // --- Personality & Cognition ---
    { id: 'p1', text: 'Do you prefer planning everything or going with the flow?', type: 'multiple_choice', category: 'Personality', options: ['Strict Planning', 'Go with flow', 'Loose guidelines'] },
    { id: 'p2', text: 'How do you recharge after a long week?', type: 'open_ended', category: 'Personality' },
    { id: 'p3', text: 'Are you more introverted or extroverted?', type: 'multiple_choice', category: 'Personality', options: ['Introverted', 'Extroverted', 'Ambivert'] },
    { id: 'p4', text: 'When making decisions, do you rely more on logic or intuition?', type: 'multiple_choice', category: 'Personality', options: ['Pure Logic', 'Gut Intuition', 'Mix of both'] },
    { id: 'p5', text: 'What is a topic you could talk about for hours without preparation?', type: 'open_ended', category: 'Personality' },
    { id: 'p6', text: 'How comfortable are you with change (1-10)?', type: 'scale', category: 'Personality' },
    { id: 'p7', text: 'Do you tend to hold grudges?', type: 'yes_no', category: 'Personality' },
    { id: 'p8', text: 'What is your biggest fear?', type: 'open_ended', category: 'Personality' },
    { id: 'p9', text: 'Do you thrive better in competitive or collaborative environments?', type: 'multiple_choice', category: 'Personality', options: ['Competitive', 'Collaborative', 'Solo work'] },
    { id: 'p10', text: 'What is one trait you admire most in others?', type: 'open_ended', category: 'Personality' },

    // --- Emotional Intelligence & Resilience ---
    { id: 'e1', text: 'How do you typically handle high-pressure situations?', type: 'open_ended', category: 'Emotional Intelligence' },
    { id: 'e2', text: 'When you fail, what is your immediate reaction?', type: 'open_ended', category: 'Emotional Intelligence' },
    { id: 'e3', text: 'How easily do you forgive yourself for mistakes (1-10)?', type: 'scale', category: 'Emotional Intelligence' },
    { id: 'e4', text: 'What makes you feel most vulnerable?', type: 'open_ended', category: 'Emotional Intelligence' },
    { id: 'e5', text: 'Do you find it easy to express your needs to others?', type: 'yes_no', category: 'Emotional Intelligence' },
    { id: 'e6', text: 'What is a recent criticism you received and how did you take it?', type: 'open_ended', category: 'Emotional Intelligence' },
    { id: 'e7', text: 'How do you deal with anger?', type: 'multiple_choice', category: 'Emotional Intelligence', options: ['Suppress it', 'Express it immediately', 'Channel it into work', 'Analyze it later'] },
    { id: 'e8', text: 'What brings you the deepest sense of peace?', type: 'open_ended', category: 'Emotional Intelligence' },
    { id: 'e9', text: 'How good are you at setting boundaries (1-10)?', type: 'scale', category: 'Emotional Intelligence' },
    { id: 'e10', text: 'Have you ever had a major paradigm shift in your thinking? What caused it?', type: 'open_ended', category: 'Emotional Intelligence' },

    // --- Relationships & Social ---
    { id: 'r1', text: 'Who is the most influential person in your life right now?', type: 'open_ended', category: 'Relationships' },
    { id: 'r2', text: 'What quality do you look for most in a friend?', type: 'open_ended', category: 'Relationships' },
    { id: 'r3', text: 'How satisfied are you with your current social circle (1-10)?', type: 'scale', category: 'Relationships' },
    { id: 'r4', text: 'Do you prefer big parties or small gatherings?', type: 'multiple_choice', category: 'Relationships', options: ['Big Parties', 'Small Gatherings', 'One-on-one'] },
    { id: 'r5', text: 'What is a dealbreaker for you in any relationship?', type: 'open_ended', category: 'Relationships' },
    { id: 'r6', text: 'Do you feel understood by the people closest to you?', type: 'yes_no', category: 'Relationships' },
    { id: 'r7', text: 'How do you show affection?', type: 'multiple_choice', category: 'Relationships', options: ['Words', 'Acts of Service', 'Gifts', 'Time', 'Touch'] },
    { id: 'r8', text: 'Who do you go to when you need advice?', type: 'open_ended', category: 'Relationships' },
    { id: 'r9', text: 'Are you a good listener?', type: 'yes_no', category: 'Relationships' },
    { id: 'r10', text: 'What is the most important lesson a past relationship taught you?', type: 'open_ended', category: 'Relationships' },

    // --- Career & Intellectual ---
    { id: 'c1', text: 'What part of your work do you find most fulfilling?', type: 'open_ended', category: 'Career' },
    { id: 'c2', text: 'Do you work to live or live to work?', type: 'multiple_choice', category: 'Career', options: ['Work to live', 'Live to work', 'Balanced'] },
    { id: 'c3', text: 'What is a book or article that changed your perspective professionally?', type: 'open_ended', category: 'Career' },
    { id: 'c4', text: 'How do you handle criticism from a superior?', type: 'open_ended', category: 'Career' },
    { id: 'c5', text: 'Do you prefer leading or following?', type: 'multiple_choice', category: 'Career', options: ['Leading', 'Following', 'Autonomous'] },
    { id: 'c6', text: 'What is a professional risk you are glad you took?', type: 'open_ended', category: 'Career' },
    { id: 'c7', text: 'How important is recognition to you (1-10)?', type: 'scale', category: 'Career' },
    { id: 'c8', text: 'What is a skill you wish you had learned earlier?', type: 'open_ended', category: 'Career' },
    { id: 'c9', text: 'How do you stay updated in your field?', type: 'open_ended', category: 'Career' },
    { id: 'c10', text: 'Would you rather have a high salary or a flexible schedule?', type: 'multiple_choice', category: 'Career', options: ['High Salary', 'Flexible Schedule'] },

    // --- Life History & Experience ---
    { id: 'h1', text: 'What is your earliest vivid memory?', type: 'open_ended', category: 'Life History' },
    { id: 'h2', text: 'What was a turning point in your life?', type: 'open_ended', category: 'Life History' },
    { id: 'h3', text: 'If you could change one decision from your past, what would it be?', type: 'open_ended', category: 'Life History' },
    { id: 'h4', text: 'Where did you grow up, and how did it shape you?', type: 'open_ended', category: 'Life History' },
    { id: 'h5', text: 'What was your favorite subject in school?', type: 'open_ended', category: 'Life History' },

    // --- Hypothetical & Abstract ---
    { id: 'a1', text: 'If you could have dinner with any historical figure, who would it be?', type: 'open_ended', category: 'Abstract' },
    { id: 'a2', text: 'If money were no object, how would you spend your days?', type: 'open_ended', category: 'Abstract' },
    { id: 'a3', text: 'Would you want to live forever if you could?', type: 'yes_no', category: 'Abstract' },
    { id: 'a4', text: 'What do you think is the meaning of life?', type: 'open_ended', category: 'Abstract' },
    { id: 'a5', text: 'If you could instantly learn any language, which would it be?', type: 'open_ended', category: 'Abstract' },
];

export const getDailyQuestions = (count: number = 3): Question[] => {
    // In a real app, this should filter out recently answered questions
    // For now, we rely on the context to filter answered ones
    const shuffled = [...QUESTIONS].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};
