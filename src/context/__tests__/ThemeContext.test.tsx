import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ThemeProvider, useTheme } from '../ThemeContext';

describe('ThemeContext', () => {
    let matchMediaMock: any;

    beforeEach(() => {
        localStorage.clear();

        // Mock matchMedia
        matchMediaMock = {
            matches: false,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        };

        Object.defineProperty(window, 'matchMedia', {
            writable: true,
            value: vi.fn().mockImplementation(() => matchMediaMock),
        });
    });

    afterEach(() => {
        document.documentElement.classList.remove('dark');
    });

    it('initializes with light mode when no preference is set', () => {
        const { result } = renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
        });

        expect(result.current.isDarkMode).toBe(false);
    });

    it('initializes from localStorage when theme is saved', () => {
        localStorage.setItem('theme', 'dark');

        const { result } = renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
        });

        expect(result.current.isDarkMode).toBe(true);
    });

    it('initializes from system preference when no localStorage value', () => {
        matchMediaMock.matches = true;

        const { result } = renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
        });

        expect(result.current.isDarkMode).toBe(true);
    });

    it('toggleDarkMode switches theme', () => {
        const { result } = renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
        });

        expect(result.current.isDarkMode).toBe(false);

        act(() => {
            result.current.toggleDarkMode();
        });

        expect(result.current.isDarkMode).toBe(true);

        act(() => {
            result.current.toggleDarkMode();
        });

        expect(result.current.isDarkMode).toBe(false);
    });

    it('updates document class when theme changes', () => {
        const { result } = renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
        });

        act(() => {
            result.current.toggleDarkMode();
        });

        expect(document.documentElement.classList.contains('dark')).toBe(true);

        act(() => {
            result.current.toggleDarkMode();
        });

        expect(document.documentElement.classList.contains('dark')).toBe(false);
    });

    it('saves theme preference to localStorage', () => {
        const { result } = renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
        });

        act(() => {
            result.current.toggleDarkMode();
        });

        expect(localStorage.getItem('theme')).toBe('dark');

        act(() => {
            result.current.toggleDarkMode();
        });

        expect(localStorage.getItem('theme')).toBe('light');
    });

    it('throws error when useTheme is used outside ThemeProvider', () => {
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => { });

        expect(() => {
            renderHook(() => useTheme());
        }).toThrow('useTheme must be used within a ThemeProvider');

        consoleError.mockRestore();
    });

    it('registers system theme change listener', () => {
        renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
        });

        expect(matchMediaMock.addEventListener).toHaveBeenCalledWith('change', expect.any(Function));
    });
});
