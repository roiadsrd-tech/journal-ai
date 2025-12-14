'use client';

import styles from './MoodPulse.module.css';

interface MoodPulseProps {
    currentMood: string | null;
    onSelect: (mood: string) => void;
}

const moods = [
    { label: 'Great', emoji: '😄' },
    { label: 'Good', emoji: '🙂' },
    { label: 'Okay', emoji: '😐' },
    { label: 'Low', emoji: '😔' },
    { label: 'Bad', emoji: '😞' },
];

export const MoodPulse: React.FC<MoodPulseProps> = ({ currentMood, onSelect }) => {
    return (
        <div className={styles.pulseContainer}>
            <h3 className={styles.pulseTitle}>How are you feeling today?</h3>
            <div className={styles.moodGrid}>
                {moods.map(m => (
                    <button
                        key={m.label}
                        className={`${styles.moodBtn} ${currentMood === m.label ? styles.selected : ''}`}
                        data-mood={m.label}
                        onClick={() => onSelect(m.label)}
                    >
                        <span role="img" aria-label={m.label}>
                            {m.emoji}
                        </span>
                        <span className={styles.moodLabel}>{m.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};
