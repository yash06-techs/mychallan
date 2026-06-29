import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import DarkModeToggle from '../DarkModeToggle';
// Import the hook to mock its return value
import { useTheme } from '../../../context/ThemeContext';

// Mock the module
vi.mock('../../../context/ThemeContext', () => ({
    useTheme: vi.fn(),
}));

describe('DarkModeToggle', () => {
    const mockToggleDarkMode = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        // Default mock implementation
        (useTheme as any).mockReturnValue({
            isDarkMode: false,
            toggleDarkMode: mockToggleDarkMode,
        });
    });

    it('renders correctly', () => {
        render(<DarkModeToggle />);
        expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('toggles dark mode on click', () => {
        render(<DarkModeToggle />);
        fireEvent.click(screen.getByRole('button'));
        expect(mockToggleDarkMode).toHaveBeenCalled();
    });

    it('shows correct label based on mode', () => {
        // Light mode
        (useTheme as any).mockReturnValue({ isDarkMode: false, toggleDarkMode: mockToggleDarkMode });
        const { rerender, getByLabelText } = render(<DarkModeToggle />);
        expect(getByLabelText('Switch to dark mode')).toBeInTheDocument();

        // Dark mode
        (useTheme as any).mockReturnValue({ isDarkMode: true, toggleDarkMode: mockToggleDarkMode });
        rerender(<DarkModeToggle />);
        expect(getByLabelText('Switch to light mode')).toBeInTheDocument();
    });
});
