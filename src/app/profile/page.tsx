'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, User, Target, Heart, Brain, Briefcase, Users, Calendar, Sparkles, Zap } from 'lucide-react';
import { LayoutWrapper } from '@/components/LayoutWrapper/LayoutWrapper';
import { useUserData } from '@/context/UserDataContext';
import styles from './page.module.css';

const categoryIcons: Record<string, React.ReactNode> = {
    'Personal Values': <Heart size={18} />,
    'Goals': <Target size={18} />,
    'Daily Reflections': <Calendar size={18} />,
    'Personality': <User size={18} />,
    'Emotional Intelligence': <Brain size={18} />,
    'Relationships': <Users size={18} />,
    'Career': <Briefcase size={18} />,
};

export default function ProfilePage() {
    const { profile, responses, deleteResponse, prompts, generateInsights, isLoading } = useUserData();

    // Group responses by category
    const groupedResponses = responses.reduce((acc, response) => {
        // Note: prompts might not be loaded yet or we look up by id
        const question = prompts.find(q => q.id === response.questionId);
        // If not found (maybe responses loaded before prompts?), handle gracefully
        // But prompts should be in context.

        // Fallback for category if question not found immediately
        const category = question?.category || 'Uncategorized';

        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push({ ...response, questionText: question?.text || 'Loading Question...' });

        return acc;
    }, {} as Record<string, Array<{ id: string; questionId: string; answer: string | number; timestamp: string; questionText: string }>>);

    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (profile.completeness / 100) * circumference;

    return (
        <LayoutWrapper>
            <div className={styles.container}>
                <motion.header
                    className={styles.header}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className={styles.title}>Your Profile</h1>
                    <p className={styles.subtitle}>Your personal context at a glance</p>
                </motion.header>

                {/* AI Insight Hero Content */}
                {profile.oneLiner && (
                    <motion.div
                        className={styles.aiHero}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <div className={styles.aiHeroHeader}>
                            <Sparkles size={20} className={styles.sparkleIcon} />
                            <span>AI Analysis</span>
                        </div>
                        <h2 className={styles.oneLiner}>"{profile.oneLiner}"</h2>

                        {profile.strengths.length > 0 && (
                            <div className={styles.strengthsRow}>
                                {profile.strengths.map((s, idx) => (
                                    <span key={idx} className={styles.strengthTag}>
                                        <Zap size={14} /> {s.name}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Dynamic Life Domains */}
                        {profile.lifeDomains && profile.lifeDomains.length > 0 && (
                            <div className={styles.lifeDomainsContainer}>
                                {profile.lifeDomains.map((domain, i) => (
                                    <div key={i} className={styles.domainCard}>
                                        <h3 className={styles.domainTitle}>{domain.name}</h3>
                                        <p className={styles.domainDesc}>{domain.description}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}

                {/* Analyze Button */}
                <div className={styles.actions}>
                    <motion.button
                        className={styles.analyzeBtn}
                        onClick={generateInsights}
                        disabled={isLoading}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Sparkles size={18} />
                        {isLoading ? 'Analyzing...' : 'Generate AI Insights'}
                    </motion.button>
                </div>

                {/* Progress Circle moved to side or smaller? Keep for now */}
                <div className={styles.statsRow}>
                    <div className={styles.progressCircle}>
                        <svg viewBox="0 0 100 100" className={styles.circleSvg}>
                            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="8" />
                            <motion.circle
                                cx="50" cy="50" r="45" fill="none"
                                stroke="url(#gradient)" strokeWidth="8" strokeLinecap="round"
                                strokeDasharray={circumference}
                                initial={{ strokeDashoffset: circumference }}
                                animate={{ strokeDashoffset }}
                                transform="rotate(-90 50 50)"
                            />
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#00f0ff" />
                                    <stop offset="100%" stopColor="#2979ff" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className={styles.progressText}>
                            <span className={styles.progressValue}>{profile.completeness}%</span>
                        </div>
                    </div>
                </div>

                {/* Responses by Category */}
                <div className={styles.responsesSection}>
                    <h2 className={styles.sectionTitle}>Your Responses</h2>

                    {Object.keys(groupedResponses).length === 0 ? (
                        <div className={styles.emptyState}>
                            <p>No responses yet. Answer questions to build your profile.</p>
                        </div>
                    ) : (
                        Object.entries(groupedResponses).map(([category, categoryResponses], idx) => (
                            <motion.div
                                key={category}
                                className={styles.categoryGroup}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <div className={styles.categoryHeader}>
                                    {categoryIcons[category] || <User size={18} />}
                                    <h3>{category}</h3>
                                    <span className={styles.count}>{categoryResponses.length}</span>
                                </div>

                                <div className={styles.responsesList}>
                                    {categoryResponses.map((response) => (
                                        <motion.div
                                            key={response.id}
                                            className={styles.responseItem}
                                        >
                                            <div className={styles.responseContent}>
                                                <p className={styles.questionText}>{response.questionText}</p>
                                                <p className={styles.answerText}>{response.answer}</p>
                                            </div>
                                            {/* Delete disabled for now as API not ready */}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </LayoutWrapper>
    );
}
