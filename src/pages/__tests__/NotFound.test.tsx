import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import NotFound from '../NotFound';

// Mock Button component
vi.mock('../components/ui/Button', () => ({
    default: ({ children, onClick, iconName }: any) => (
        <button onClick={onClick} data-icon={iconName}>
            {children}
        </button>
    ),
}));

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('NotFound', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        // Mock window.history.back
        window.history.back = vi.fn();
    });

    it('renders 404 message', () => {
        render(
            <MemoryRouter>
                <NotFound />
            </MemoryRouter>
        );

        expect(screen.getByText('404')).toBeInTheDocument();
        expect(screen.getByText('Page Not Found')).toBeInTheDocument();
        expect(screen.getByText("The page you're looking for doesn't exist. Let's get you back!")).toBeInTheDocument();
    });

    it('renders Go Back button', () => {
        render(
            <MemoryRouter>
                <NotFound />
            </MemoryRouter>
        );

        expect(screen.getByText('Go Back')).toBeInTheDocument();
    });

    it('renders Back to Home button', () => {
        render(
            <MemoryRouter>
                <NotFound />
            </MemoryRouter>
        );

        expect(screen.getByText('Back to Home')).toBeInTheDocument();
    });

    it('calls window.history.back when Go Back is clicked', () => {
        render(
            <MemoryRouter>
                <NotFound />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText('Go Back'));
        expect(window.history.back).toHaveBeenCalled();
    });

    it('navigates to home when Back to Home is clicked', () => {
        render(
            <MemoryRouter>
                <NotFound />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText('Back to Home'));
        expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('renders with proper styling classes', () => {
        const { container } = render(
            <MemoryRouter>
                <NotFound />
            </MemoryRouter>
        );

        expect(container.querySelector('.min-h-screen')).toBeInTheDocument();
    });
});
