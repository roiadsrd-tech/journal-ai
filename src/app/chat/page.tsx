'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, ToggleLeft, ToggleRight, Loader2 } from 'lucide-react';
import { LayoutWrapper } from '@/components/LayoutWrapper/LayoutWrapper';
import { useUserData } from '@/context/UserDataContext';
import styles from './page.module.css';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
}

export default function ChatPage() {
    const { contextSummary } = useUserData();
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [useContext, setUseContext] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            id: `msg_${Date.now()}`,
            role: 'user',
            content: input.trim(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: input.trim(),
                    context: useContext ? contextSummary : null,
                    history: messages.slice(-10), // Last 10 messages for context
                }),
            });

            if (!response.ok) throw new Error('Failed to get response');

            const data = await response.json();

            const assistantMessage: Message = {
                id: `msg_${Date.now()}_ai`,
                role: 'assistant',
                content: data.message,
            };

            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            const errorMessage: Message = {
                id: `msg_${Date.now()}_error`,
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please try again.',
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <LayoutWrapper>
            <div className={styles.container}>
                <motion.header
                    className={styles.header}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className={styles.headerText}>
                        <h1 className={styles.title}>AI Chat</h1>
                        <p className={styles.subtitle}>Your personalized assistant</p>
                    </div>

                    <motion.button
                        className={styles.contextToggle}
                        onClick={() => setUseContext(!useContext)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {useContext ? <ToggleRight size={24} className={styles.toggleOn} /> : <ToggleLeft size={24} />}
                        <span>Context {useContext ? 'ON' : 'OFF'}</span>
                    </motion.button>
                </motion.header>

                {useContext && contextSummary && (
                    <motion.div
                        className={styles.contextBanner}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                    >
                        <p>🧠 Using your personal context for personalized responses</p>
                    </motion.div>
                )}

                <div className={styles.messagesContainer}>
                    {messages.length === 0 ? (
                        <div className={styles.emptyState}>
                            <Bot size={48} className={styles.emptyIcon} />
                            <h2>Start a Conversation</h2>
                            <p>I'll use your personal context to give you tailored advice and insights.</p>
                        </div>
                    ) : (
                        <AnimatePresence>
                            {messages.map((message) => (
                                <motion.div
                                    key={message.id}
                                    className={`${styles.message} ${styles[message.role]}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <div className={styles.messageIcon}>
                                        {message.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                                    </div>
                                    <div className={styles.messageContent}>
                                        {message.content}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    )}

                    {isLoading && (
                        <motion.div
                            className={`${styles.message} ${styles.assistant}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className={styles.messageIcon}>
                                <Bot size={18} />
                            </div>
                            <div className={styles.typingIndicator}>
                                <Loader2 size={20} className={styles.spinner} />
                                <span>Thinking...</span>
                            </div>
                        </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                <div className={styles.inputSection}>
                    <div className={styles.inputWrapper}>
                        <textarea
                            className={styles.input}
                            placeholder="Ask me anything..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            rows={1}
                        />
                        <motion.button
                            className={styles.sendBtn}
                            onClick={sendMessage}
                            disabled={!input.trim() || isLoading}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Send size={20} />
                        </motion.button>
                    </div>
                </div>
            </div>
        </LayoutWrapper>
    );
}
