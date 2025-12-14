'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

// Types derived from Prisma (or replicated here for client)
export type QuestionType = 'open_ended' | 'multiple_choice' | 'scale' | 'yes_no';

export interface Question {
    id: string;
    text: string;
    type: QuestionType; // We might need to map DB "category/type" if we stored it simply
    category: string;
    options?: string[];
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
    oneLiner: string;
    strengths: { name: string; score: number }[];
    lifeDomains: { name: string; description: string }[];
    lastActiveDate: string;
}

interface UserDataContextType {
    responses: Response[];
    prompts: Question[];
    profile: UserProfile;
    answeredQuestionIds: string[];
    addResponse: (questionId: string, answer: string | number) => Promise<void>;
    deleteResponse: (responseId: string) => Promise<void>;
    getUnansweredQuestions: (count: number) => Question[];
    refreshData: () => void;
    contextSummary: string;
    isDailyDone: boolean;
    markDailyDone: () => void;
    todayCount: number;
    isLoading: boolean;
    generateInsights: () => Promise<void>;
    currentMood: string | null;
    setMood: (mood: string) => void;
}

const UserDataContext = createContext<UserDataContextType | undefined>(undefined);

export const UserDataProvider = ({ children }: { children: ReactNode }) => {
    const [responses, setResponses] = useState<Response[]>([]);
    const [prompts, setPrompts] = useState<Question[]>([]);
    const [profile, setProfile] = useState<UserProfile>({
        streak: 0,
        completeness: 0,
        contextSummary: '',
        oneLiner: '',
        strengths: [],
        lifeDomains: [],
        lastActiveDate: ''
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isDailyDone, setIsDailyDone] = useState(false); // Local state for session
    const [currentMood, setCurrentMood] = useState<string | null>(null);

    const setMood = useCallback((mood: string) => {
        setCurrentMood(mood);
        // Here we could persist to DB if needed
        // localStorage.setItem('daily_mood', mood); 
    }, []);

    // Fetch data
    const refreshData = useCallback(async () => {
        setIsLoading(true);
        try {
            // 1. Fetch Prompts
            const promptsRes = await fetch('/api/prompts');
            const promptsData = await promptsRes.json();

            // Map DB structure to Client structure
            // Note: DB doesn't have 'type' or 'options' column in the simplified schema yet
            // We will infer or hardcode for now based on category or default to 'open_ended'
            const mappedPrompts = promptsData.map((p: any) => ({
                id: p.id,
                text: p.text,
                category: p.category,
                type: 'open_ended', // Default for MVP DB schema
                options: []
            }));
            setPrompts(mappedPrompts);

            // 2. Fetch Responses
            const responsesRes = await fetch('/api/responses');
            const responsesData = await responsesRes.json();

            const mappedResponses = responsesData.map((r: any) => ({
                id: r.id,
                questionId: r.promptId,
                answer: r.text,
                timestamp: r.createdAt
            }));
            setResponses(mappedResponses);

            // 3. Generate Insights if we have data
            if (mappedResponses.length >= 3) {
                // Debounce or check if we already have a recent summary to save costs?
                // For demo, we might call it. But let's be careful with costs.
                // We will make a separate function generateInsights() that user can trigger or we trigger on Profile page load
            }

            const completeness = mappedPrompts.length > 0
                ? Math.round((mappedResponses.length / mappedPrompts.length) * 100)
                : 0;

            setProfile(prev => ({ ...prev, completeness }));

        } catch (err) {
            console.error('Failed to fetch data', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        refreshData();
    }, [refreshData]);

    const addResponse = useCallback(async (questionId: string, answer: string | number) => {
        // Optimistic Update
        const newResponse = {
            id: `temp_${Date.now()}`,
            questionId,
            answer,
            timestamp: new Date().toISOString()
        };
        setResponses(prev => [newResponse, ...prev]);

        try {
            await fetch('/api/responses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ promptId: questionId, text: String(answer) })
            });
            // Optionally refresh to get real ID
        } catch (err) {
            console.error('Failed to save response', err);
            // Revert optimistic update ideally
        }
    }, []);

    const deleteResponse = useCallback(async (responseId: string) => {
        // TODO: Implement DELETE API
        console.warn('Delete not implemented in API yet');
    }, []);

    const getUnansweredQuestions = useCallback((count: number): Question[] => {
        const answeredIds = responses.map(r => r.questionId);
        const unanswered = prompts.filter(q => !answeredIds.includes(q.id));
        const shuffled = [...unanswered].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }, [prompts, responses]);

    const markDailyDone = useCallback(() => setIsDailyDone(true), []);

    const generateInsights = useCallback(async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/ai/summarize', { method: 'POST' });
            const data = await res.json();

            if (data.one_liner) {
                setProfile(prev => ({
                    ...prev,
                    oneLiner: data.one_liner,
                    strengths: data.strengths || [],
                    lifeDomains: data.life_domains || [],
                    contextSummary: data.context_summary || prev.contextSummary,
                }));
            }
        } catch (err) {
            console.error('Failed to generate insights', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const value: UserDataContextType = {
        responses,
        prompts,
        profile,
        answeredQuestionIds: responses.map(r => r.questionId),
        addResponse,
        deleteResponse,
        getUnansweredQuestions,
        refreshData,
        generateInsights, // Export this
        contextSummary: profile.contextSummary,
        isDailyDone,
        markDailyDone,
        todayCount: responses.filter(r => new Date(r.timestamp).toDateString() === new Date().toDateString()).length,
        isLoading,
        currentMood,
        setMood
    };

    return (
        <UserDataContext.Provider value={value}>
            {children}
        </UserDataContext.Provider>
    );
};

export const useUserData = (): UserDataContextType => {
    const context = useContext(UserDataContext);
    if (!context) {
        throw new Error('useUserData must be used within a UserDataProvider');
    }
    return context;
};
