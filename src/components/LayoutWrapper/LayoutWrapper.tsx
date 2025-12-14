'use client';

import React, { ReactNode } from 'react';
import { Navigation } from '../Navigation/Navigation';
import styles from './LayoutWrapper.module.css';

interface LayoutWrapperProps {
    children: ReactNode;
}

export const LayoutWrapper = ({ children }: LayoutWrapperProps) => {
    return (
        <div className={styles.layout}>
            <main className={styles.main}>
                {children}
            </main>
            <Navigation />
        </div>
    );
};
