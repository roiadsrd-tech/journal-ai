'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle } from 'lucide-react';
import { LayoutWrapper } from '@/components/LayoutWrapper/LayoutWrapper';
import { QuestionCard } from '@/components/QuestionCard/QuestionCard';
import { StreakBadge } from '@/components/StreakBadge/StreakBadge';
import { useUserData } from '@/context/UserDataContext';
import { Question } from '@/data/questions';
import styles from './page.module.css';
import { Hero } from '@/components/Hero/Hero';
import { MoodPulse } from '@/components/MoodPulse/MoodPulse';

const DAILY_QUESTION_COUNT = 3;
const EXTENDED_QUESTION_COUNT = 20;

export default function Home() {
    const {
        profile,
        getUnansweredQuestions,
        addResponse,
        isDailyDone,
        markDailyDone,
        todayCount,
        currentMood,
        setMood,
    } = useUserData();

    const [questions, setQuestions] = React.useState<Question[]>([]);
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [showCompletion, setShowCompletion] = React.useState(false);
    const [isExtendedMode, setIsExtendedMode] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        setIsLoading(true);
        if (isDailyDone && !isExtendedMode) {
            setShowCompletion(true);
        } else {
            const count = isExtendedMode ? EXTENDED_QUESTION_COUNT : DAILY_QUESTION_COUNT;
            setQuestions(getUnansweredQuestions(count));
            setCurrentIndex(0);
            setShowCompletion(false);
        }
        setIsLoading(false);
    }, [isDailyDone, isExtendedMode, getUnansweredQuestions]);

    const handleAnswer = (answer: string | number) => {
        const currentQuestion = questions[currentIndex];
        addResponse(currentQuestion.id, answer);
        if (currentIndex + 1 >= questions.length) {
            if (!isExtendedMode) markDailyDone();
            setShowCompletion(true);
        } else {
            setCurrentIndex(prev => prev + 1);
        }
    };

    const startExtendedMode = () => {
        setIsExtendedMode(true);
        setShowCompletion(false);
        setQuestions(getUnansweredQuestions(EXTENDED_QUESTION_COUNT));
        setCurrentIndex(0);
    };

    if (isLoading) {
        return (
            <LayoutWrapper>
                <div className={styles.container}>
                    <div className={styles.loading}>Loading...</div>
                </div>
            </LayoutWrapper>
        );
    }

    return (
        <LayoutWrapper>
            <div className={styles.mainWrapper}>
                {/* Hero Section */}
                <Hero />

                {/* Daily Questions Section */}
                <div id="daily-questions" className={styles.container}>
                    <motion.header
                        className={styles.header}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div>
                            <h2 className={styles.greeting}>Daily Reflection</h2>
                            <p className={styles.subtitle}>Let's help you grow today</p>
                        </div>
                        <StreakBadge streak={profile.streak} />
                    </motion.header>

                    {/* Mood Pulse */}
                    {questions.length > 0 && !showCompletion && (
                        <div style={{ marginBottom: '2rem' }}>
                            <MoodPulse currentMood={currentMood} onSelect={setMood} />
                        </div>
                    )}

                    {/* Main Content */}
                    <div className={styles.content}>
                        <AnimatePresence mode="wait">
                            {showCompletion ? (
                                <motion.div
                                    key="completion"
                                    className={styles.completionCard}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.2, type: 'spring' }}
                                    >
                                        <CheckCircle size={80} className={styles.successIcon} />
                                    </motion.div>
                                    <h2 className={styles.completionTitle}>
                                        {isExtendedMode ? 'Amazing Progress!' : 'Daily Check‑in Complete!'}
                                    </h2>
                                    <p className={styles.completionText}>
                                        You've answered {todayCount} questions today
                                    </p>
                                    <div className={styles.statsRow}>
                                        <div className={styles.stat}>
                                            <span className={styles.statValue}>{profile.streak}</span>
                                            <span className={styles.statLabel}>Day Streak</span>
                                        </div>
                                        <div className={styles.stat}>
                                            <span className={styles.statValue}>{profile.completeness}%</span>
                                            <span className={styles.statLabel}>Profile Complete</span>
                                        </div>
                                    </div>
                                    {!isExtendedMode && (
                                        <motion.button
                                            className={styles.extendedBtn}
                                            onClick={startExtendedMode}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <Sparkles size={20} />
                                            Answer More Questions
                                            <ArrowRight size={20} />
                                        </motion.button>
                                    )}
                                    {isExtendedMode && (
                                        <motion.button
                                            className={styles.extendedBtn}
                                            onClick={startExtendedMode}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <Sparkles size={20} />
                                            Keep Going
                                            <ArrowRight size={20} />
                                        </motion.button>
                                    )}
                                </motion.div>
                            ) : questions.length > 0 ? (
                                <QuestionCard
                                    key={questions[currentIndex].id}
                                    question={questions[currentIndex]}
                                    onAnswer={handleAnswer}
                                    currentIndex={currentIndex}
                                    totalCount={questions.length}
                                />
                            ) : (
                                <motion.div
                                    className={styles.emptyState}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <Sparkles size={48} className={styles.emptyIcon} />
                                    <h2>You've answered all questions!</h2>
                                    <p>Check back tomorrow for new reflections.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </LayoutWrapper>
    );
}
