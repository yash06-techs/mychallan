import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import MainLayout from '../MainLayout';
import { MemoryRouter } from 'react-router-dom';

// Mock child components
vi.mock('../../ui/PrimaryNavigation', () => ({
    default: () => <header data-testid="primary-navigation">Navigation</header>,
}));

// Mock lucide-react icons used in Footer
vi.mock('lucide-react', () => ({
    Phone: () => <span data-testid="icon-phone">Phone</span>,
    Mail: () => <span data-testid="icon-mail">Mail</span>,
    MapPin: () => <span data-testid="icon-map-pin">MapPin</span>,
}));

describe('MainLayout', () => {
    it('renders children within main tag', () => {
        render(
            <MemoryRouter>
                <MainLayout>
                    <div data-testid="child-content">Test Content</div>
                </MainLayout>
            </MemoryRouter>
        );

        expect(screen.getByTestId('child-content')).toBeInTheDocument();
        expect(screen.getByText('Test Content')).toBeInTheDocument();
    });

    it('renders navigation and footer', () => {
        render(
            <MemoryRouter>
                <MainLayout>
                    <div>Content</div>
                </MainLayout>
            </MemoryRouter>
        );

        expect(screen.getByTestId('primary-navigation')).toBeInTheDocument();
        // Check for Footer by looking for its content
        expect(screen.getByText('MyChallans')).toBeInTheDocument();
        expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
    });

    it('has correct structure (header, main, footer)', () => {
        const { container } = render(
            <MemoryRouter>
                <MainLayout>
                    <div>Content</div>
                </MainLayout>
            </MemoryRouter>
        );

        // Structure check: div > [nav, main, footer]
        // Main tag should exist
        expect(container.querySelector('main')).toBeInTheDocument();
        expect(container.querySelector('main')).toHaveClass('pt-24');
        expect(container.querySelector('footer')).toBeInTheDocument();
    });
});
