import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DashboardStats from '../DashboardStats';

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
    motion: {
        div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    },
}));

describe('DashboardStats', () => {
    const mockChallans = [
        { id: 1, amount: 1000, status: 'Pending', type: 'Online' },
        { id: 2, amount: 500, status: 'Paid', type: 'Online' },
        { id: 3, amount: 2000, status: 'Pending', type: 'Offline' },
    ];

    it('renders total challans count correctly', () => {
        render(<DashboardStats challans={mockChallans} />);
        expect(screen.getByText('Total Challans')).toBeInTheDocument();
        expect(screen.getByText('3')).toBeInTheDocument(); // Total count
    });

    it('calculates and renders total pending amount correctly', () => {
        render(<DashboardStats challans={mockChallans} />);
        expect(screen.getByText('Total Amount')).toBeInTheDocument();
        // Pending amounts: 1000 + 2000 = 3000
        expect(screen.getByText('₹3,000')).toBeInTheDocument();
    });

    it('renders challan type distribution correctly', () => {
        render(<DashboardStats challans={mockChallans} />);
        expect(screen.getByText('Challan Types')).toBeInTheDocument();

        // Online: 2
        expect(screen.getByText('2')).toBeInTheDocument();
        expect(screen.getByText('Online')).toBeInTheDocument();

        // Offline: 1
        expect(screen.getByText('1')).toBeInTheDocument();
        expect(screen.getByText('Offline')).toBeInTheDocument();
    });

    it('renders Pay All button when onPayAll is provided', () => {
        const onPayAll = vi.fn();
        render(<DashboardStats challans={mockChallans} onPayAll={onPayAll} />);

        const payButton = screen.getByText('Pay All');
        expect(payButton).toBeInTheDocument();

        fireEvent.click(payButton);
        expect(onPayAll).toHaveBeenCalledTimes(1);
    });

    it('does not render Pay All button when onPayAll is not provided', () => {
        render(<DashboardStats challans={mockChallans} />);
        expect(screen.queryByText('Pay All')).not.toBeInTheDocument();
    });

    it('handles empty challans list', () => {
        render(<DashboardStats challans={[]} />);
        const zeros = screen.getAllByText('0');
        expect(zeros.length).toBeGreaterThanOrEqual(1);

        expect(screen.getByText('₹0')).toBeInTheDocument(); // Total amount
    });

    it('handles challans with missing amount', () => {
        const challansWithMissingAmount = [
            { id: 1, status: 'Pending', type: 'Online' },
            { id: 2, amount: 500, status: 'Pending', type: 'Online' },
        ];
        render(<DashboardStats challans={challansWithMissingAmount} />);
        // 0 + 500 = 500
        expect(screen.getByText('₹500')).toBeInTheDocument();
    });
});
