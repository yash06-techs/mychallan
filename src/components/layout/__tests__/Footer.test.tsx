import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Footer from '../Footer';
import { MemoryRouter } from 'react-router-dom';

// Mock lucide-react icons
vi.mock('lucide-react', () => ({
    Phone: () => <span data-testid="icon-phone">Phone</span>,
    Mail: () => <span data-testid="icon-mail">Mail</span>,
    MapPin: () => <span data-testid="icon-map-pin">MapPin</span>,
}));

// Mock static constants if needed, but they are just imported objects.
// Assuming CONTACT_INFO is standard.

describe('Footer', () => {
    it('renders MyChallans brand and description', () => {
        render(
            <MemoryRouter>
                <Footer />
            </MemoryRouter>
        );
        expect(screen.getByText('MyChallans')).toBeInTheDocument();
        expect(screen.getByText('Managing your traffic challans made simple and secure.')).toBeInTheDocument();
    });

    it('renders Quick Links section', () => {
        render(
            <MemoryRouter>
                <Footer />
            </MemoryRouter>
        );
        expect(screen.getByText('Quick Links')).toBeInTheDocument();
        expect(screen.getByText('Home')).toBeInTheDocument();
        expect(screen.getByText('How It Works')).toBeInTheDocument();
    });

    it('renders Contact Us section with icons', () => {
        render(
            <MemoryRouter>
                <Footer />
            </MemoryRouter>
        );
        expect(screen.getByText('Contact Us')).toBeInTheDocument();
        expect(screen.getByTestId('icon-phone')).toBeInTheDocument();
        expect(screen.getByTestId('icon-mail')).toBeInTheDocument();
        expect(screen.getByTestId('icon-map-pin')).toBeInTheDocument();
    });

    it('renders copyright with current year', () => {
        render(
            <MemoryRouter>
                <Footer />
            </MemoryRouter>
        );
        const year = new Date().getFullYear();
        expect(screen.getByText((content) => content.includes(`© ${year} MyChallans`))).toBeInTheDocument();
    });

    it('renders privacy and terms links', () => {
        render(
            <MemoryRouter>
                <Footer />
            </MemoryRouter>
        );
        expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
        expect(screen.getByText('Terms of Service')).toBeInTheDocument();
    });
});
