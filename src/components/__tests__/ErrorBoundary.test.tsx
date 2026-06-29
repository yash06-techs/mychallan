import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach, afterAll } from 'vitest';
import ErrorBoundary from '../ErrorBoundary';

// Silence console.error for this test file as we expect errors
const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => { });

const ThrowError = () => {
    throw new Error('Test Error');
};

describe('ErrorBoundary', () => {
    afterEach(() => {
        consoleErrorSpy.mockClear();
    });

    afterAll(() => {
        consoleErrorSpy.mockRestore();
    });

    it('renders children when no error occurs', () => {
        render(
            <ErrorBoundary>
                <div>Safe Content</div>
            </ErrorBoundary>
        );
        expect(screen.getByText('Safe Content')).toBeInTheDocument();
    });

    it('renders fallback UI when an error occurs', () => {
        render(
            <ErrorBoundary>
                <ThrowError />
            </ErrorBoundary>
        );

        expect(screen.getByText('Something went wrong')).toBeInTheDocument();
        expect(screen.getByText('We encountered an unexpected error while processing your request.')).toBeInTheDocument();
    });
});
