import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import App from '../App';

// Mock all context providers
vi.mock('../context/AuthContext', () => ({
    AuthProvider: ({ children }: any) => <div data-testid="auth-provider">{children}</div>,
}));

vi.mock('../context/OtpContext', () => ({
    OtpProvider: ({ children }: any) => <div data-testid="otp-provider">{children}</div>,
}));

vi.mock('../context/ThemeContext', () => ({
    ThemeProvider: ({ children }: any) => <div data-testid="theme-provider">{children}</div>,
}));

// Mock Routes component
vi.mock('../Routes', () => ({
    default: () => React.createElement('div', { 'data-testid': 'routes' }, 'Routes Component'),
}));

// Mock ToastContainer
vi.mock('react-toastify', () => ({
    ToastContainer: () => <div data-testid="toast-container">Toast</div>,
}));

describe('App', () => {
    it('renders with all providers in correct hierarchy', () => {
        render(<App />);

        // Check that all providers are present
        expect(screen.getByTestId('theme-provider')).toBeInTheDocument();
        expect(screen.getByTestId('auth-provider')).toBeInTheDocument();
        expect(screen.getByTestId('otp-provider')).toBeInTheDocument();
    });

    it('renders Routes component', () => {
        render(<App />);
        expect(screen.getByTestId('routes')).toBeInTheDocument();
        expect(screen.getByText('Routes Component')).toBeInTheDocument();
    });

    it('renders ToastContainer', () => {
        render(<App />);
        expect(screen.getByTestId('toast-container')).toBeInTheDocument();
    });

    it('has correct provider nesting order', () => {
        const { container } = render(<App />);

        // ThemeProvider should be outermost
        const themeProvider = container.querySelector('[data-testid="theme-provider"]');
        expect(themeProvider).toBeInTheDocument();

        // AuthProvider should be inside ThemeProvider
        const authProvider = themeProvider?.querySelector('[data-testid="auth-provider"]');
        expect(authProvider).toBeInTheDocument();

        // OtpProvider should be inside AuthProvider
        const otpProvider = authProvider?.querySelector('[data-testid="otp-provider"]');
        expect(otpProvider).toBeInTheDocument();
    });
});
