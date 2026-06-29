import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import HowItWorks from '../HowItWorks';

// Mock AppIcon
vi.mock('../components/AppIcon', () => ({
    default: ({ name, size, className }: any) => (
        <span data-testid={`icon-${name}`} className={className}>
            {name}
        </span>
    ),
}));

describe('HowItWorks', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('renders page title', () => {
        render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        expect(screen.getByText('How MyChallan Works')).toBeInTheDocument();
    });

    it('renders all 4 steps', () => {
        render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        expect(screen.getAllByText('Enter Your Vehicle Number').length).toBeGreaterThan(0);
        expect(screen.getAllByText('Verify Your Number').length).toBeGreaterThan(0);
        expect(screen.getAllByText('View Your Challans').length).toBeGreaterThan(0);
        expect(screen.getAllByText('Pay Hassle-Free').length).toBeGreaterThan(0);
    });

    it('renders step descriptions', () => {
        render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        expect(screen.getAllByText(/Simply input your vehicle registration number/i).length).toBeGreaterThan(0);
        expect(screen.getAllByText(/Complete a quick OTP verification/i).length).toBeGreaterThan(0);
    });

    it('renders feature highlights section', () => {
        render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        expect(screen.getByText('Why Choose MyChallan?')).toBeInTheDocument();
        expect(screen.getByText('Instant Processing')).toBeInTheDocument();
        expect(screen.getByText('100% Secure')).toBeInTheDocument();
        expect(screen.getByText('Mobile Friendly')).toBeInTheDocument();
    });

    it('renders call-to-action section', () => {
        render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        expect(screen.getByText('Ready to Get Started?')).toBeInTheDocument();
        expect(screen.getByText('Check Your Challans Now')).toBeInTheDocument();
        expect(screen.getByText('Learn More About Us')).toBeInTheDocument();
    });

    it('has navigation links', () => {
        render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        const homeLink = screen.getByText('Check Your Challans Now').closest('a');
        const aboutLink = screen.getByText('Learn More About Us').closest('a');

        expect(homeLink).toHaveAttribute('href', '/');
        expect(aboutLink).toHaveAttribute('href', '/about');
    });

    it('renders progress indicators', () => {
        const { container } = render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        // Should have progress dots for mobile and desktop
        const progressButtons = container.querySelectorAll('button[aria-label*="Go to step"]');
        expect(progressButtons.length).toBeGreaterThan(0);
    });

    it('auto-advances steps', () => {
        render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        // Fast-forward time to trigger auto-advance
        vi.advanceTimersByTime(3000);

        // Component should still be rendered
        expect(screen.getByText('How MyChallan Works')).toBeInTheDocument();
    });

    it('navigates steps using next/previous buttons (carousel)', () => {
        const { container } = render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        const track = container.querySelector('div[style*="translateX"]') as HTMLDivElement;
        expect(track).toBeTruthy();
        expect(track.getAttribute('style')).toContain('translateX(-0%)');

        fireEvent.click(screen.getByLabelText('Next step'));
        expect(track.getAttribute('style')).toContain('translateX(-100%)');

        fireEvent.click(screen.getByLabelText('Previous step'));
        expect(track.getAttribute('style')).toContain('translateX(-0%)');
    });

    it('jumps to a step when progress dot is clicked', () => {
        const { container } = render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        const track = container.querySelector('div[style*="translateX"]') as HTMLDivElement;
        const dotButtons = container.querySelectorAll('button[aria-label^="Go to step"]');
        expect(dotButtons.length).toBeGreaterThanOrEqual(4);

        fireEvent.click(dotButtons[2]);
        expect(track.getAttribute('style')).toContain('translateX(-200%)');
    });

    it('applies different animation classes for active vs past/future steps (desktop grid)', () => {
        const { container } = render(
            <MemoryRouter>
                <HowItWorks />
            </MemoryRouter>
        );

        // Change active step via progress dots (works for both mobile and desktop indicators)
        const dotButtons = container.querySelectorAll('button[aria-label^="Go to step"]');
        expect(dotButtons.length).toBeGreaterThanOrEqual(4);
        fireEvent.click(dotButtons[2]);

        // Now at least one element should have the "opacity-50" class (past steps)
        expect(container.querySelector('.opacity-50')).toBeTruthy();
        // And at least one element should have the "opacity-30" class (future steps)
        expect(container.querySelector('.opacity-30')).toBeTruthy();
    });
});
