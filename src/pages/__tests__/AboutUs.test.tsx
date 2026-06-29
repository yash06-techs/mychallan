import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AboutUs from '../AboutUs';

// Mock AppIcon
vi.mock('../components/AppIcon', () => ({
    default: ({ name }: any) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

describe('AboutUs', () => {
    it('renders page title', () => {
        render(<AboutUs />);
        expect(screen.getByText('About MyChallan')).toBeInTheDocument();
    });

    it('renders mission statement', () => {
        render(<AboutUs />);

        expect(screen.getByText(/We are an India-focused legal-tech and mobility support platform/i)).toBeInTheDocument();
        expect(screen.getByText(/helping vehicle owners discover, manage, and resolve traffic challans/i)).toBeInTheDocument();
    });

    it('describes platform benefits', () => {
        render(<AboutUs />);

        expect(screen.getByText(/Traffic challans often go unnoticed/i)).toBeInTheDocument();
        expect(screen.getByText(/Our platform bridges the gap/i)).toBeInTheDocument();
    });

    it('mentions legal partners', () => {
        render(<AboutUs />);

        expect(screen.getByText(/We work with experienced legal partners/i)).toBeInTheDocument();
    });

    it('states the mission', () => {
        render(<AboutUs />);

        expect(screen.getByText(/Our mission is to simplify on-road legal compliance/i)).toBeInTheDocument();
    });

    it('has proper layout structure', () => {
        const { container } = render(<AboutUs />);

        expect(container.querySelector('.min-h-screen')).toBeInTheDocument();
        expect(container.querySelector('.container')).toBeInTheDocument();
    });
});
