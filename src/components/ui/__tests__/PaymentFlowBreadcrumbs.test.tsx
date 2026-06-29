import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import PaymentFlowBreadcrumbs from '../PaymentFlowBreadcrumbs';
import { useLocation } from 'react-router-dom';

// Mock react-router-dom
vi.mock('react-router-dom', () => ({
    useLocation: vi.fn(),
}));

describe('PaymentFlowBreadcrumbs', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('does not render outside of payment flow', () => {
        (useLocation as any).mockReturnValue({ pathname: '/' });
        const { container } = render(<PaymentFlowBreadcrumbs />);
        expect(container).toBeEmptyDOMElement();
    });

    it('renders on challan details page', () => {
        (useLocation as any).mockReturnValue({ pathname: '/challan-details' });
        render(<PaymentFlowBreadcrumbs />);

        expect(screen.getAllByText('Challan Details')[0]).toBeInTheDocument();
        expect(screen.getAllByText('Payment Method')[0]).toBeInTheDocument();
        expect(screen.getByText('Step 1 of 2')).toBeInTheDocument();
    });

    it('renders on payment method selection page', () => {
        (useLocation as any).mockReturnValue({ pathname: '/payment-method-selection' });
        render(<PaymentFlowBreadcrumbs />);

        expect(screen.getAllByText('Challan Details')[0]).toBeInTheDocument();
        expect(screen.getAllByText('Payment Method')[0]).toBeInTheDocument();

        // Step 1 should be completed (checked)
        // We can check for the check icon, but simpler to check styles or specific text not present?
        // Let's check for visual indication if possible, or just general rendering.
    });

    it('calls onBack when back button is clicked', () => {
        (useLocation as any).mockReturnValue({ pathname: '/challan-details' });
        const onBack = vi.fn();
        render(<PaymentFlowBreadcrumbs onBack={onBack} />);

        fireEvent.click(screen.getByText('Back'));
        expect(onBack).toHaveBeenCalled();
    });

    it('calls window.history.back when onBack is not provided', () => {
        (useLocation as any).mockReturnValue({ pathname: '/challan-details' });

        // Mock window.history.back
        const backMock = vi.fn();
        // Save original
        const originalBack = window.history.back;
        window.history.back = backMock;

        render(<PaymentFlowBreadcrumbs />);

        fireEvent.click(screen.getByText('Back'));
        expect(backMock).toHaveBeenCalled();

        // Restore
        window.history.back = originalBack;
    });
});
