import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import QuickStatsGrid from '../QuickStatsGrid';

vi.mock('../../../../components/AppIcon', () => ({
    default: () => <span>Icon</span>,
}));

describe('QuickStatsGrid', () => {
    it('renders without crashing', () => {
        const stats = [
            { id: '1', label: 'Total', value: '10', icon: 'FileText', color: 'bg-primary' },
            { id: '2', label: 'Online', value: '5', icon: 'CheckCircle', color: 'bg-success' },
        ];
        render(
            <MemoryRouter>
                <QuickStatsGrid stats={stats} />
            </MemoryRouter>
        );
        expect(document.body).toBeInTheDocument();
    });

    it('renders positive trend indicator', () => {
        const stats = [
            {
                id: '1',
                label: 'Paid',
                value: '3',
                icon: 'CheckCircle',
                color: 'bg-success',
                trend: { isPositive: true, value: 12 },
            },
        ];

        render(
            <MemoryRouter>
                <QuickStatsGrid stats={stats} />
            </MemoryRouter>
        );

        expect(screen.getByText('Paid')).toBeInTheDocument();
        expect(screen.getByText('12%')).toBeInTheDocument();
    });

    it('renders negative trend indicator using absolute value', () => {
        const stats = [
            {
                id: '1',
                label: 'Overdue',
                value: '2',
                icon: 'AlertCircle',
                color: 'bg-error',
                trend: { isPositive: false, value: -7 },
            },
        ];

        render(
            <MemoryRouter>
                <QuickStatsGrid stats={stats} />
            </MemoryRouter>
        );

        expect(screen.getByText('Overdue')).toBeInTheDocument();
        expect(screen.getByText('7%')).toBeInTheDocument();
    });

    it('does not render trend indicator when trend is missing', () => {
        const stats = [
            { id: '1', label: 'Total', value: '10', icon: 'FileText', color: 'bg-primary' },
        ];

        const { container } = render(
            <MemoryRouter>
                <QuickStatsGrid stats={stats} />
            </MemoryRouter>
        );

        expect(screen.getByText('Total')).toBeInTheDocument();
        expect(container.textContent).not.toMatch(/%/);
        expect(screen.queryByText(/%/)).not.toBeInTheDocument();
    });
});
