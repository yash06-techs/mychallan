import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Routes from '../Routes';

// Mock all page components
vi.mock('../pages/homepage-dashboard', () => ({
    default: () => <div>Homepage Dashboard</div>,
}));

vi.mock('../pages/AboutUs', () => ({
    default: () => <div>About Us</div>,
}));

vi.mock('../pages/HowItWorks', () => ({
    default: () => <div>How It Works</div>,
}));

vi.mock('../pages/NotFound', () => ({
    default: () => <div>Not Found</div>,
}));

vi.mock('../pages/PrivacyPolicy', () => ({
    default: () => <div>Privacy Policy</div>,
}));

vi.mock('../pages/TermsAndConditions', () => ({
    default: () => <div>Terms and Conditions</div>,
}));

vi.mock('../pages/verification/Login', () => ({
    default: () => <div>Login</div>,
}));

vi.mock('../pages/verification/PhoneVerification', () => ({
    default: () => <div>Phone Verification</div>,
}));

vi.mock('../pages/verification/OtpVerification', () => ({
    default: () => <div>OTP Verification</div>,
}));

vi.mock('../pages/verification/PendingChallans', () => ({
    default: () => <div>Pending Challans</div>,
}));

vi.mock('../pages/challans/ChallanDetail', () => ({
    default: () => <div>Challan Detail</div>,
}));

vi.mock('../pages/challans/ChallanPayment', () => ({
    default: () => <div>Challan Payment</div>,
}));

vi.mock('../pages/challans/ChallanBulkPayment', () => ({
    default: () => <div>Challan Bulk Payment</div>,
}));

vi.mock('../pages/challans/ChallanPaymentOptions', () => ({
    default: () => <div>Challan Payment Options</div>,
}));

vi.mock('../pages/challans/ChallanNetBanking', () => ({
    default: () => <div>Challan Net Banking</div>,
}));

vi.mock('../pages/challans/PaymentSuccess', () => ({
    default: () => <div>Payment Success</div>,
}));

// Mock infrastructure components
vi.mock('../components/ScrollToTop', () => ({
    default: () => null,
}));

vi.mock('../components/ErrorBoundary', () => ({
    default: ({ children }: any) => <div>{children}</div>,
}));

vi.mock('../components/layout/MainLayout', () => ({
    default: ({ children }: any) => <div data-testid="main-layout">{children}</div>,
}));

vi.mock('../ProtectedRoute', () => ({
    default: ({ children }: any) => <div data-testid="protected-route">{children}</div>,
}));

describe('Routes', () => {
    it('renders without crashing', () => {
        render(<Routes />);
        expect(screen.getByTestId('main-layout')).toBeInTheDocument();
    });

    it('renders homepage on root path', () => {
        window.history.pushState({}, '', '/');
        render(<Routes />);
        expect(screen.getByText('Homepage Dashboard')).toBeInTheDocument();
    });

    it('renders public routes correctly', () => {
        // Test a few public routes
        const publicRoutes = [
            { path: '/about', text: 'About Us' },
            { path: '/how-it-works', text: 'How It Works' },
            { path: '/login', text: 'Login' },
            { path: '/privacy-policy', text: 'Privacy Policy' },
            { path: '/terms-condition', text: 'Terms and Conditions' },
        ];

        publicRoutes.forEach(({ path, text }) => {
            window.history.pushState({}, '', path);
            const { unmount } = render(<Routes />);
            expect(screen.getByText(text)).toBeInTheDocument();
            unmount();
        });
    });

    it('wraps protected routes with ProtectedRoute component', () => {
        window.history.pushState({}, '', '/all-challans');
        render(<Routes />);

        const protectedRoutes = screen.getAllByTestId('protected-route');
        expect(protectedRoutes.length).toBeGreaterThan(0);
    });

    it('renders 404 page for unknown routes', () => {
        window.history.pushState({}, '', '/unknown-route');
        render(<Routes />);
        expect(screen.getByText('Not Found')).toBeInTheDocument();
    });
});
