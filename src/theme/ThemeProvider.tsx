'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from './theme';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
    themeMode: ThemeMode;
    setThemeMode: (mode: ThemeMode) => void;
    isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

interface ThemeProviderProps {
    children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    const [themeMode, setThemeMode] = useState<ThemeMode>('system');
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Get theme preference from localStorage or default to system
        const savedTheme = localStorage.getItem('theme-mode') as ThemeMode;
        if (savedTheme) {
            setThemeMode(savedTheme);
        }
    }, []);

    useEffect(() => {
        // Determine if dark mode should be applied
        let shouldBeDark = false;

        if (themeMode === 'dark') {
            shouldBeDark = true;
        } else if (themeMode === 'light') {
            shouldBeDark = false;
        } else {
            // System preference
            shouldBeDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        }

        setIsDark(shouldBeDark);

        // Save to localStorage
        localStorage.setItem('theme-mode', themeMode);

        // Update document class for Tailwind dark mode compatibility
        if (shouldBeDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [themeMode]);

    useEffect(() => {
        // Listen for system theme changes
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = () => {
            if (themeMode === 'system') {
                setIsDark(mediaQuery.matches);
                if (mediaQuery.matches) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [themeMode]);

    const theme = isDark ? darkTheme : lightTheme;

    return (
        <ThemeContext.Provider value={{ themeMode, setThemeMode, isDark }}>
            <MuiThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </MuiThemeProvider>
        </ThemeContext.Provider>
    );
}
