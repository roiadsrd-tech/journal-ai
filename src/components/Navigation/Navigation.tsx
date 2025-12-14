'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, MessageCircle, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Navigation.module.css';

const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/profile', icon: User, label: 'Profile' },
    { href: '/chat', icon: MessageCircle, label: 'Chat' },
    { href: '/insights', icon: BarChart3, label: 'Insights' },
];

export const Navigation = () => {
    const pathname = usePathname();

    return (
        <nav className={styles.nav}>
            <div className={styles.navInner}>
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href} className={styles.navItem}>
                            <motion.div
                                className={`${styles.iconWrapper} ${isActive ? styles.active : ''}`}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <item.icon size={24} />
                                {isActive && (
                                    <motion.div
                                        className={styles.activeIndicator}
                                        layoutId="activeNav"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </motion.div>
                            <span className={styles.label}>{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};
