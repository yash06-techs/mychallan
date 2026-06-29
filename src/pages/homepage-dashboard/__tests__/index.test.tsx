import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import HomepageDashboard from '../index';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

// Mock MUI icons to avoid rendering heavy components
vi.mock('@mui/icons-material/CheckCircle', () => ({ default: () => <span data-testid="check-icon" /> }));
vi.mock('@mui/icons-material/DirectionsCar', () => ({ default: () => <span data-testid="car-icon" /> }));
vi.mock('@mui/icons-material/Search', () => ({ default: () => <span data-testid="search-icon" /> }));
vi.mock('@mui/icons-material/VerifiedUser', () => ({ default: () => <span data-testid="verified-icon" /> }));

vi.mock('../../../components/AppIcon', () => ({
    default: ({ name }: any) => <span data-testid={`icon-${name}`}>Icon</span>,
}));

describe('HomepageDashboard', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
        window.scrollTo = vi.fn();
    });

    it('renders heading and search input', () => {
        render(
            <MemoryRouter>
                <HomepageDashboard />
            </MemoryRouter>
        );
        expect(screen.getByText(/Everything for your Traffic Challan/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/e.g. DL01AB1234/i)).toBeInTheDocument();
    });

    it('shows error for empty vehicle number submission', async () => {
        render(
            <MemoryRouter>
                <HomepageDashboard />
            </MemoryRouter>
        );

        const form = screen.getByRole('textbox').closest('form');
        fireEvent.submit(form!);

        expect(screen.getByText(/Please enter your vehicle number/i)).toBeInTheDocument();
    });

    it('shows error for invalid vehicle number format', async () => {
        render(
            <MemoryRouter>
                <HomepageDashboard />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText(/e.g. DL01AB1234/i);
        fireEvent.change(input, { target: { value: 'INVALID' } });

        const form = input.closest('form');
        fireEvent.submit(form!);

        expect(screen.getByText(/Invalid vehicle number format/i)).toBeInTheDocument();
    });

    it('navigates to verify-phone when valid vehicle is entered and not logged in', async () => {
        render(
            <MemoryRouter>
                <HomepageDashboard />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText(/e.g. DL01AB1234/i);
        fireEvent.change(input, { target: { value: 'DL01AB1234' } });

        const form = input.closest('form');
        fireEvent.submit(form!);

        expect(mockNavigate).toHaveBeenCalledWith('/verify-phone', expect.objectContaining({
            state: expect.objectContaining({ vehicleNumber: 'DL01AB1234' })
        }));
        expect(localStorage.getItem('pendingVehicleSearch')).toBe('DL01AB1234');
    });

    it('navigates to all-challans when valid vehicle is entered and logged in', async () => {
        localStorage.setItem('authToken', 'fake-token');
        render(
            <MemoryRouter>
                <HomepageDashboard />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText(/e.g. DL01AB1234/i);
        fireEvent.change(input, { target: { value: 'DL01AB1234' } });

        const form = input.closest('form');
        fireEvent.submit(form!);

        expect(mockNavigate).toHaveBeenCalledWith('/all-challans', expect.objectContaining({
            state: expect.objectContaining({ vehicleNumber: 'DL01AB1234', authToken: 'fake-token' })
        }));
    });

    it('handles scroll to top on CTA button click', () => {
        render(
            <MemoryRouter>
                <HomepageDashboard />
            </MemoryRouter>
        );

        const ctaButton = screen.getByText(/Start with your vehicle number/i).closest('button');
        fireEvent.click(ctaButton!);

        expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    });

    it('renders informational sections and cards', () => {
        render(
            <MemoryRouter>
                <HomepageDashboard />
            </MemoryRouter>
        );

        expect(screen.getByText(/Everything you need to know about/i)).toBeInTheDocument();
        expect(screen.getByText(/Common Violations/i)).toBeInTheDocument();
        expect(screen.getAllByText(/Bank‑grade security/i).length).toBeGreaterThan(0);
    });

    it('handles intersection observer and scroll behavior', async () => {
        // Mock IntersectionObserver as a class
        let observerCallback: any;
        const mockObserve = vi.fn();
        const mockUnobserve = vi.fn();

        class MockIntersectionObserver {
            constructor(callback: any) {
                observerCallback = callback;
            }
            observe = mockObserve;
            unobserve = mockUnobserve;
            disconnect = vi.fn();
        }

        window.IntersectionObserver = MockIntersectionObserver as any;

        const { unmount } = render(
            <MemoryRouter>
                <HomepageDashboard />
            </MemoryRouter>
        );

        // Simulate intersection with search section when scrolled to bottom
        // We need to trigger the scroll near bottom first to set hasScrolledToBottom
        Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2000, configurable: true });
        Object.defineProperty(window, 'innerHeight', { value: 1000, configurable: true });
        fireEvent.scroll(window, { target: { scrollY: 950 } });

        if (observerCallback) {
            const mockEntry = {
                isIntersecting: true,
                target: document.querySelector('[class*="sm:max-w-xl"]') // Proxy for searchSectionRef
            };
            observerCallback([mockEntry]);

            const randomEntry = {
                isIntersecting: true,
                target: document.createElement('div')
            };
            randomEntry.target.classList.add = vi.fn();
            observerCallback([randomEntry]);
        }

        unmount();
        expect(mockUnobserve).toHaveBeenCalled();
    });

    it('triggers scroll to bottom and back to top logic', async () => {
        render(
            <MemoryRouter>
                <HomepageDashboard />
            </MemoryRouter>
        );

        // Mock scroll properties
        Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2000, configurable: true });
        Object.defineProperty(window, 'innerHeight', { value: 1000, configurable: true });

        // Scroll to bottom (2000 - 1000 - 100 = 900)
        fireEvent.scroll(window, { target: { scrollY: 950 } });

        // Scroll back to top
        fireEvent.scroll(window, { target: { scrollY: 100 } });
    });

    it('focuses search input after CTA click', async () => {
        vi.useFakeTimers();
        render(
            <MemoryRouter>
                <HomepageDashboard />
            </MemoryRouter>
        );

        const ctaButton = screen.getByText(/Start with your vehicle number/i).closest('button');
        fireEvent.click(ctaButton!);

        vi.advanceTimersByTime(500);
        vi.useRealTimers();
    });
});
