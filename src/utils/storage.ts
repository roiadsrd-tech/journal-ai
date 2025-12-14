import { Response, UserProfile } from '@/data/questions';

const RESPONSES_KEY = 'journal_ai_responses';
const PROFILE_KEY = 'journal_ai_profile';
const ANSWERED_QUESTIONS_KEY = 'journal_ai_answered_questions';

// Get all responses
export const getResponses = (): Response[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(RESPONSES_KEY);
    return data ? JSON.parse(data) : [];
};

// Save a response
export const saveResponse = (response: Response): void => {
    const responses = getResponses();
    responses.push(response);
    localStorage.setItem(RESPONSES_KEY, JSON.stringify(responses));

    // Track answered questions
    const answeredIds = getAnsweredQuestionIds();
    if (!answeredIds.includes(response.questionId)) {
        answeredIds.push(response.questionId);
        localStorage.setItem(ANSWERED_QUESTIONS_KEY, JSON.stringify(answeredIds));
    }
};

// Delete a response
export const deleteResponse = (responseId: string): void => {
    const responses = getResponses().filter(r => r.id !== responseId);
    localStorage.setItem(RESPONSES_KEY, JSON.stringify(responses));
};

// Get answered question IDs
export const getAnsweredQuestionIds = (): string[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(ANSWERED_QUESTIONS_KEY);
    return data ? JSON.parse(data) : [];
};

// Get user profile
export const getProfile = (): UserProfile => {
    if (typeof window === 'undefined') {
        return { streak: 0, completeness: 0, contextSummary: '', lastActiveDate: '' };
    }
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : { streak: 0, completeness: 0, contextSummary: '', lastActiveDate: '' };
};

// Save profile
export const saveProfile = (profile: UserProfile): void => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
};

// Update streak
export const updateStreak = (): number => {
    const profile = getProfile();
    const today = new Date().toDateString();
    const lastActive = profile.lastActiveDate;

    if (lastActive === today) {
        return profile.streak;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    let newStreak = 1;
    if (lastActive === yesterday.toDateString()) {
        newStreak = profile.streak + 1;
    }

    saveProfile({ ...profile, streak: newStreak, lastActiveDate: today });
    return newStreak;
};

// Calculate completeness based on answered questions
export const calculateCompleteness = (totalQuestions: number): number => {
    const answeredIds = getAnsweredQuestionIds();
    return Math.min(100, Math.round((answeredIds.length / totalQuestions) * 100));
};

// Generate context summary from responses
export const generateContextSummary = (responses: Response[], questions: { id: string; text: string; category: string }[]): string => {
    if (responses.length === 0) return 'No context available yet.';

    const grouped: Record<string, string[]> = {};

    responses.forEach(response => {
        const question = questions.find(q => q.id === response.questionId);
        if (question) {
            if (!grouped[question.category]) {
                grouped[question.category] = [];
            }
            grouped[question.category].push(`Q: ${question.text} A: ${response.answer}`);
        }
    });

    let summary = '';
    Object.entries(grouped).forEach(([category, qas]) => {
        summary += `[${category}]\n`;
        qas.forEach(qa => {
            summary += `- ${qa}\n`;
        });
        summary += '\n';
    });

    return summary.trim();
};

// Get responses grouped by category
export const getResponsesByCategory = (responses: Response[], questions: { id: string; category: string }[]): Record<string, Response[]> => {
    const grouped: Record<string, Response[]> = {};

    responses.forEach(response => {
        const question = questions.find(q => q.id === response.questionId);
        if (question) {
            if (!grouped[question.category]) {
                grouped[question.category] = [];
            }
            grouped[question.category].push(response);
        }
    });

    return grouped;
};

// Get activity data for the last 7 days
export const getActivityData = (): { day: string; count: number }[] => {
    const responses = getResponses();
    const days: { day: string; count: number }[] = [];

    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toDateString();
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

        const count = responses.filter(r => {
            const rDate = new Date(r.timestamp).toDateString();
            return rDate === dateStr;
        }).length;

        days.push({ day: dayName, count });
    }

    return days;
};

// Check if daily questions are completed
export const isDailyCompleted = (): boolean => {
    if (typeof window === 'undefined') return false;
    const today = new Date().toDateString();
    const completedKey = `daily_completed_${today}`;
    return localStorage.getItem(completedKey) === 'true';
};

// Mark daily as completed
export const markDailyCompleted = (): void => {
    const today = new Date().toDateString();
    const completedKey = `daily_completed_${today}`;
    localStorage.setItem(completedKey, 'true');
};

// Get today's question count
export const getTodayQuestionCount = (): number => {
    const responses = getResponses();
    const today = new Date().toDateString();
    return responses.filter(r => new Date(r.timestamp).toDateString() === today).length;
};
