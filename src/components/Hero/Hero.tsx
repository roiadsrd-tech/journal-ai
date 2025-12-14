'use client';

import { motion } from 'framer-motion';
import { ArrowRight, BarChart2, Brain, Sparkles, Target } from 'lucide-react';
import { useUserData } from '@/context/UserDataContext';
import styles from './Hero.module.css';

export const Hero = () => {
    const { profile } = useUserData();

    // Determine dynamic content
    const insightTitle = profile.strengths.length > 0
        ? `Focus on ${profile.strengths[0].name}`
        : "Begin Your Journey";

    const insightText = profile.oneLiner
        ? profile.oneLiner
        : "Journal AI builds a context of your life. Start answering questions to see your insights here.";

    return (
        <section className={styles.heroSection}>
            {/* Dynamic Background Elements */}
            <div className={styles.auroraBg}>
                <div className={styles.orb1} />
                <div className={styles.orb2} />
                <div className={styles.orb3} />
            </div>

            <div className={styles.contentWrapper}>
                <div className={styles.centerContent}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className={styles.titleWrapper}
                    >
                        <span className={styles.betaTag}>
                            <Sparkles size={14} />
                            Personal AI Architect
                        </span>
                        <h1 className={styles.title}>
                            Power your growth with <span className={styles.gradientText}>Journal AI</span>
                        </h1>
                        <p className={styles.subtitle}>
                            Turn your daily reflections into clear insights, goals, and actionable plans.
                            The intelligent journal that helps you understand yourself.
                        </p>

                        <motion.button
                            className={styles.ctaButton}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Start Journaling
                            <ArrowRight size={20} />
                        </motion.button>
                    </motion.div>

                    {/* Floating Glass Dashboard */}
                    <motion.div
                        className={styles.dashboardPreview}
                        initial={{ opacity: 0, y: 40, rotateX: 10 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        {/* Central Insight Card */}
                        <div className={`${styles.glassCard} ${styles.mainCard}`}>
                            <div className={styles.cardHeader}>
                                <Brain className={styles.iconPurple} />
                                <span>Today's Insight</span>
                            </div>
                            <h3>{insightTitle}</h3>
                            <p>{insightText}</p>
                            <div className={styles.chartArea}>
                                <div className={styles.bar1}></div>
                                <div className={styles.bar2}></div>
                                <div className={styles.bar3}></div>
                                <div className={styles.bar4}></div>
                            </div>
                        </div>

                        {/* Floating Stats Cards */}
                        <motion.div
                            className={`${styles.glassCard} ${styles.statCard1}`}
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className={styles.cardIcon}>
                                <Target size={20} color="#00e676" />
                            </div>
                            <div className={styles.cardInfo}>
                                <span className={styles.label}>Completeness</span>
                                <span className={styles.value}>{profile.completeness}%</span>
                            </div>
                        </motion.div>

                        <motion.div
                            className={`${styles.glassCard} ${styles.statCard2}`}
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        >
                            <div className={styles.cardIcon}>
                                <BarChart2 size={20} color="#00f0ff" />
                            </div>
                            <div className={styles.cardInfo}>
                                <span className={styles.label}>Streak</span>
                                <span className={styles.value}>{profile.streak} Days</span>
                            </div>
                        </motion.div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
};
