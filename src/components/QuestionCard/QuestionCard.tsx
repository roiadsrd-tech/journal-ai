'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, ChevronLeft, ChevronRight } from 'lucide-react';
import { Question } from '@/data/questions';
import styles from './QuestionCard.module.css';

interface QuestionCardProps {
    question: Question;
    onAnswer: (answer: string | number) => void;
    currentIndex: number;
    totalCount: number;
}

export const QuestionCard = ({ question, onAnswer, currentIndex, totalCount }: QuestionCardProps) => {
    const [textAnswer, setTextAnswer] = useState('');
    const [scaleValue, setScaleValue] = useState(5);

    const handleSubmit = () => {
        if (question.type === 'open_ended' && textAnswer.trim()) {
            onAnswer(textAnswer.trim());
            setTextAnswer('');
        } else if (question.type === 'scale') {
            onAnswer(scaleValue);
        }
    };

    const handleOptionSelect = (option: string) => {
        onAnswer(option);
    };

    const handleYesNo = (value: boolean) => {
        onAnswer(value ? 'Yes' : 'No');
    };

    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
        >
            <div className={styles.progress}>
                <span>{currentIndex + 1} / {totalCount}</span>
                <div className={styles.progressBar}>
                    <motion.div
                        className={styles.progressFill}
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentIndex + 1) / totalCount) * 100}%` }}
                    />
                </div>
            </div>

            <div className={styles.category}>{question.category}</div>

            <h2 className={styles.questionText}>{question.text}</h2>

            <div className={styles.answerSection}>
                {question.type === 'open_ended' && (
                    <div className={styles.textInputWrapper}>
                        <textarea
                            className={styles.textInput}
                            placeholder="Type your answer..."
                            value={textAnswer}
                            onChange={(e) => setTextAnswer(e.target.value)}
                            rows={4}
                        />
                        <motion.button
                            className={styles.submitBtn}
                            onClick={handleSubmit}
                            disabled={!textAnswer.trim()}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Send size={20} />
                        </motion.button>
                    </div>
                )}

                {question.type === 'multiple_choice' && question.options && (
                    <div className={styles.options}>
                        {question.options.map((option) => (
                            <motion.button
                                key={option}
                                className={styles.optionBtn}
                                onClick={() => handleOptionSelect(option)}
                                whileHover={{ scale: 1.02, backgroundColor: 'rgba(138, 43, 226, 0.3)' }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {option}
                            </motion.button>
                        ))}
                    </div>
                )}

                {question.type === 'scale' && (
                    <div className={styles.scaleWrapper}>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            value={scaleValue}
                            onChange={(e) => setScaleValue(Number(e.target.value))}
                            className={styles.slider}
                        />
                        <div className={styles.scaleLabels}>
                            <span>1</span>
                            <span className={styles.scaleValue}>{scaleValue}</span>
                            <span>10</span>
                        </div>
                        <motion.button
                            className={styles.submitBtn}
                            onClick={handleSubmit}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Submit
                        </motion.button>
                    </div>
                )}

                {question.type === 'yes_no' && (
                    <div className={styles.yesNoWrapper}>
                        <motion.button
                            className={`${styles.yesNoBtn} ${styles.yesBtn}`}
                            onClick={() => handleYesNo(true)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Yes
                        </motion.button>
                        <motion.button
                            className={`${styles.yesNoBtn} ${styles.noBtn}`}
                            onClick={() => handleYesNo(false)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            No
                        </motion.button>
                    </div>
                )}
            </div>
        </motion.div>
    );
};
