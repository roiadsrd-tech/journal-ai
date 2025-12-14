'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Calendar, Target } from 'lucide-react';
import { LayoutWrapper } from '@/components/LayoutWrapper/LayoutWrapper';
import { StreakBadge } from '@/components/StreakBadge/StreakBadge';
import { useUserData } from '@/context/UserDataContext';
import { QUESTIONS } from '@/data/questions';
import { getActivityData } from '@/utils/storage';
import styles from './page.module.css';

const COLORS = ['#00f0ff', '#2979ff', '#00e5ff', '#651fff', '#2962ff', '#00b0ff'];

export default function InsightsPage() {
    const { profile, responses } = useUserData();
    const [activityData, setActivityData] = useState<{ day: string; count: number }[]>([]);

    useEffect(() => {
        setActivityData(getActivityData());
    }, [responses]);

    // Calculate category distribution
    const categoryData = responses.reduce((acc, response) => {
        const question = QUESTIONS.find(q => q.id === response.questionId);
        if (question) {
            const existing = acc.find(c => c.name === question.category);
            if (existing) {
                existing.value += 1;
            } else {
                acc.push({ name: question.category, value: 1 });
            }
        }
        return acc;
    }, [] as { name: string; value: number }[]);

    const totalResponses = responses.length;
    const avgPerDay = totalResponses > 0 ? (totalResponses / 7).toFixed(1) : '0';

    return (
        <LayoutWrapper>
            <div className={styles.container}>
                <motion.header
                    className={styles.header}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className={styles.title}>Insights</h1>
                    <p className={styles.subtitle}>Visualize your reflection journey</p>
                </motion.header>

                {/* Stats Row */}
                <motion.div
                    className={styles.statsRow}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className={styles.statCard}>
                        <TrendingUp size={24} className={styles.statIcon} />
                        <div className={styles.statValue}>{totalResponses}</div>
                        <div className={styles.statLabel}>Total Responses</div>
                    </div>
                    <div className={styles.statCard}>
                        <Calendar size={24} className={styles.statIcon} />
                        <div className={styles.statValue}>{avgPerDay}</div>
                        <div className={styles.statLabel}>Avg per Day</div>
                    </div>
                    <div className={styles.statCard}>
                        <Target size={24} className={styles.statIcon} />
                        <div className={styles.statValue}>{profile.completeness}%</div>
                        <div className={styles.statLabel}>Complete</div>
                    </div>
                </motion.div>

                {/* Streak */}
                <motion.div
                    className={styles.streakSection}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <StreakBadge streak={profile.streak} />
                </motion.div>

                {/* Activity Chart */}
                <motion.div
                    className={styles.chartCard}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <h2 className={styles.chartTitle}>Activity (Last 7 Days)</h2>
                    <div className={styles.chartWrapper}>
                        <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={activityData}>
                                <XAxis
                                    dataKey="day"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(0,0,0,0.8)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '8px',
                                    }}
                                />
                                <Bar
                                    dataKey="count"
                                    fill="url(#barGradient)"
                                    radius={[4, 4, 0, 0]}
                                />
                                <defs>
                                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#00f0ff" />
                                        <stop offset="100%" stopColor="#2979ff" />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Category Distribution */}
                {categoryData.length > 0 && (
                    <motion.div
                        className={styles.chartCard}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <h2 className={styles.chartTitle}>Top Categories</h2>
                        <div className={styles.chartWrapper}>
                            <ResponsiveContainer width="100%" height={200}>
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        paddingAngle={2}
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            background: 'rgba(0,0,0,0.8)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className={styles.legend}>
                            {categoryData.map((entry, index) => (
                                <div key={entry.name} className={styles.legendItem}>
                                    <span
                                        className={styles.legendColor}
                                        style={{ background: COLORS[index % COLORS.length] }}
                                    />
                                    <span className={styles.legendLabel}>{entry.name}</span>
                                    <span className={styles.legendValue}>{entry.value}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </LayoutWrapper>
    );
}
