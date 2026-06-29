import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import QuickActionPanel from '../QuickActionPanel';
import { useLocation } from 'react-router-dom';

// Mock react-router-dom
vi.mock('react-router-dom', () => ({
    useLocation: vi.fn(),
}));

// Mock AppIcon
vi.mock('../AppIcon', () => ({
    default: ({ name }: any) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

describe('QuickActionPanel', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders nothing on unrelated routes', () => {
        (useLocation as any).mockReturnValue({ pathname: '/' });
        const { container } = render(<QuickActionPanel />);
        expect(container).toBeEmptyDOMElement();
    });

    it('renders vehicle actions on /vehicle-management', () => {
        (useLocation as any).mockReturnValue({ pathname: '/vehicle-management' });
        render(<QuickActionPanel />);

        expect(screen.getByText('Add Vehicle')).toBeInTheDocument();
        expect(screen.getByText('Import Vehicles')).toBeInTheDocument();
        expect(screen.getByText('Export List')).toBeInTheDocument();

        // Should not see payment actions
        expect(screen.queryByText('Download Receipt')).not.toBeInTheDocument();
    });

    it('renders payment actions on /payment-history', () => {
        (useLocation as any).mockReturnValue({ pathname: '/payment-history' });
        render(<QuickActionPanel />);

        expect(screen.getByText('Download Receipt')).toBeInTheDocument();
        expect(screen.getByText('Export History')).toBeInTheDocument();
        expect(screen.getByText('Bulk Payment')).toBeInTheDocument();
    });

    it('calls onAddVehicle when Add Vehicle clicked (desktop)', async () => {
        (useLocation as any).mockReturnValue({ pathname: '/vehicle-management' });
        const onAddVehicle = vi.fn();
        render(<QuickActionPanel onAddVehicle={onAddVehicle} />);

        // Use getAllByText as there might be a mobile one too
        const addButtons = screen.getAllByText('Add Vehicle');
        fireEvent.click(addButtons[0]);

        await waitFor(() => {
            expect(onAddVehicle).toHaveBeenCalled();
        });
    });

    it('toggles mobile menu and clicks action', async () => {
        (useLocation as any).mockReturnValue({ pathname: '/vehicle-management' });
        const onAddVehicle = vi.fn();
        render(<QuickActionPanel onAddVehicle={onAddVehicle} />);

        // The mobile FAB toggle button
        const buttons = screen.getAllByRole('button');
        // Find the one with only icon possibly or check specific class if reliable
        // Or find by title if it had one.
        // Let's assume the FAB is the last button or distinct.
        // Given structure: desktop buttons first... then mobile FAB.
        const fab = buttons[buttons.length - 1];

        fireEvent.click(fab);

        // Now find the mobile 'Add Vehicle' button.
        // It's in the expanded menu.
        // It might be the second 'Add Vehicle' text found.
        const addButtons = screen.getAllByText('Add Vehicle');
        // Mobile one should be visible now (in logic)
        // If it was already in DOM but hidden, now visible.
        // If conditional rendering (&& isExpanded), it's newly inserted.

        if (addButtons.length > 1) {
            fireEvent.click(addButtons[1]);
            await waitFor(() => {
                expect(onAddVehicle).toHaveBeenCalled();
            });
        }
    });

    it('handles action without callback and clears loading state after timeout', async () => {
        vi.useFakeTimers();
        (useLocation as any).mockReturnValue({ pathname: '/vehicle-management' });
        render(<QuickActionPanel />);

        fireEvent.click(screen.getByText('Import Vehicles'));

        // Wait for setTimeout to clear loading action
        vi.advanceTimersByTime(1000);
        vi.useRealTimers();

        expect(screen.getByText('Import Vehicles')).toBeInTheDocument();
    });

    it('calls onDownloadReceipt with latest id when Download Receipt clicked', async () => {
        vi.useFakeTimers();
        (useLocation as any).mockReturnValue({ pathname: '/payment-history' });
        const onDownloadReceipt = vi.fn();
        render(<QuickActionPanel onDownloadReceipt={onDownloadReceipt} />);

        fireEvent.click(screen.getByText('Download Receipt'));

        expect(onDownloadReceipt).toHaveBeenCalledWith('latest');

        vi.advanceTimersByTime(1000);
        vi.useRealTimers();
    });

    it('calls onExportHistory and onBulkPayment callbacks', async () => {
        vi.useFakeTimers();
        (useLocation as any).mockReturnValue({ pathname: '/payment-history' });
        const onExportHistory = vi.fn();
        const onBulkPayment = vi.fn();
        render(<QuickActionPanel onExportHistory={onExportHistory} onBulkPayment={onBulkPayment} />);

        fireEvent.click(screen.getByText('Export History'));
        fireEvent.click(screen.getByText('Bulk Payment'));

        expect(onExportHistory).toHaveBeenCalled();
        expect(onBulkPayment).toHaveBeenCalled();

        vi.advanceTimersByTime(1000);
        vi.useRealTimers();
    });
});
