'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import styles from './StreakBadge.module.css';

interface StreakBadgeProps {
    streak: number;
}

export const StreakBadge = ({ streak }: StreakBadgeProps) => {
    return (
        <motion.div
            className={styles.badge}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut'
                }}
                className={styles.flameWrapper}
            >
                <Flame className={styles.flame} size={28} />
            </motion.div>
            <span className={styles.count}>{streak}</span>
            <span className={styles.label}>day streak</span>
        </motion.div>
    );
};
