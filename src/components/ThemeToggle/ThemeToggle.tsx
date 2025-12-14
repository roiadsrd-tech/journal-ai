import React, { useEffect, useState } from 'react';
import styles from './ThemeToggle.module.css';

const ThemeToggle: React.FC = () => {
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        const saved = localStorage.getItem('theme');
        if (saved === 'light') setIsDark(false);
        else setIsDark(true);
        applyTheme(saved === 'light' ? 'light' : 'dark');
    }, []);

    const applyTheme = (theme: 'light' | 'dark') => {
        const root = document.documentElement;
        if (theme === 'dark') {
            root.style.setProperty('--color-bg', '#000000');
            root.style.setProperty('--color-primary', '#00f0ff');
            root.style.setProperty('--color-secondary', '#2979ff');
        } else {
            root.style.setProperty('--color-bg', '#ffffff');
            root.style.setProperty('--color-primary', '#2979ff');
            root.style.setProperty('--color-secondary', '#00f0ff');
        }
    };

    const toggle = () => {
        const newDark = !isDark;
        setIsDark(newDark);
        const theme = newDark ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
        applyTheme(theme);
    };

    return (
        <button className={styles.toggleBtn} onClick={toggle}>
            {isDark ? '🌙 Dark' : '☀️ Light'}
        </button>
    );
};

export default ThemeToggle;
