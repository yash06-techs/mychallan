import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import ChallanBulkPayment from '../ChallanBulkPayment';
import { calculatePaymentFees } from 'services/challans.service';
import { createPaymentOrder } from 'services/payment.service';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
        useLocation: vi.fn(),
    };
});

vi.mock('../../../components/AppIcon', () => ({
    default: ({ name }: { name: string }) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

vi.mock('services/challans.service', () => ({
    calculatePaymentFees: vi.fn(),
}));

vi.mock('services/payment.service', () => ({
    createPaymentOrder: vi.fn(),
    verifyPayment: vi.fn(),
}));

vi.mock('react-toastify', () => ({
    toast: {
        error: vi.fn(),
    },
}));

describe('ChallanBulkPayment', () => {
    const mockChallans = [
        { id: 'CH1', challanNumber: 'C1', offense: 'Speeding', amount: 500 },
        { id: 'CH2', challanNumber: 'C2', offense: 'Parking', amount: 300 },
    ];

    const mockFees = {
        original_amount: 800,
        total_legal_fees: 60,
        gst_on_legal_fees: 10.8,
        platform_fee: 99,
        total_additional_fees: 169.8,
        final_amount: 969.8,
        gst_percentage: 18,
        platform_fee_flat: 99,
        breakdown: [
            { challan_number: 'C1', state: 'Delhi', challan_amount: 500, legal_fee: 30 },
            { challan_number: 'C2', state: 'Delhi', challan_amount: 300, legal_fee: 30 },
        ],
    };

    beforeEach(() => {
        vi.clearAllMocks();
        (calculatePaymentFees as any).mockResolvedValue(mockFees);
        (createPaymentOrder as any).mockResolvedValue({
            order_id: 'test_order',
            amount: 88000,
            currency: 'INR',
        });

        // Mock Razorpay as a constructor correctly
        (window as any).Razorpay = vi.fn().mockImplementation(function () {
            return {
                open: vi.fn(),
                on: vi.fn(),
            };
        });
    });

    it('renders error message when no challans are selected', async () => {
        (useLocation as any).mockReturnValue({ state: { challans: [] } });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        // Wait for loading spinner to disappear
        await waitFor(() => {
            expect(screen.queryByRole('progressbar') || screen.queryByRole('img', { hidden: true })).not.toBeInTheDocument();
            expect(screen.getByText(/No challans selected/i)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText(/Back to Pending Challans/i));
        expect(mockNavigate).toHaveBeenCalledWith('/all-challans');
    });

    it('renders selected challans and payment summary', async () => {
        (useLocation as any).mockReturnValue({
            state: { challans: mockChallans, vehicleNumber: 'ABC', phoneNumber: '123' }
        });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        // Wait for loading spinner to disappear
        await waitFor(() => {
            expect(screen.queryByRole('progressbar') || screen.queryByRole('img', { hidden: true })).not.toBeInTheDocument();
        });

        await waitFor(() => {
            expect(screen.getByText('C1')).toBeInTheDocument();
            expect(screen.getByText('C2')).toBeInTheDocument();
            expect(screen.getByText('₹500')).toBeInTheDocument();
            expect(screen.getByText('₹300')).toBeInTheDocument();
            expect(screen.getByText('₹800')).toBeInTheDocument();
            expect(screen.getByText('₹60')).toBeInTheDocument();
            expect(screen.getByText('₹10.8')).toBeInTheDocument();
            expect(screen.getByText('₹99')).toBeInTheDocument();
            expect(screen.getByText('₹969.80')).toBeInTheDocument();
        });
    });

    it('handles payment process with Razorpay success callback', async () => {
        let successHandler: any;
        (window as any).Razorpay = vi.fn().mockImplementation(function (options: any) {
            successHandler = options.handler;
            return {
                open: vi.fn(),
                on: vi.fn(),
            };
        });

        (useLocation as any).mockReturnValue({
            state: { challans: mockChallans, vehicleNumber: 'ABC', phoneNumber: '123' }
        });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        await waitFor(() => expect(screen.getByText('Complete Payment')).toBeInTheDocument());

        const payButton = screen.queryByText('Complete Payment')?.closest('button');
        fireEvent.click(payButton!);

        await waitFor(() => expect(createPaymentOrder).toHaveBeenCalled());

        // Simulate success handler call
        successHandler({ razorpay_payment_id: 'pay_123' });
        expect(mockNavigate).toHaveBeenCalledWith('/challans/success', expect.any(Object));
    });

    it('handles payment failure', async () => {
        let onHandler: any;
        (window as any).Razorpay = vi.fn().mockImplementation(function () {
            return {
                open: vi.fn(),
                on: vi.fn((event, handler) => {
                    if (event === 'payment.failed') onHandler = handler;
                }),
            };
        });

        (useLocation as any).mockReturnValue({
            state: { challans: mockChallans, vehicleNumber: 'ABC', phoneNumber: '123' }
        });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        await waitFor(() => expect(screen.getByText('Complete Payment')).toBeInTheDocument());

        fireEvent.click(screen.queryByText('Complete Payment')?.closest('button')!);

        await waitFor(() => expect((window as any).Razorpay).toHaveBeenCalled());

        // Simulate failure handler
        onHandler({ error: { code: 'FAIL' } });
        // toast.error is called
    });

    it('handles payment process with Razorpay', async () => {
        (useLocation as any).mockReturnValue({
            state: { challans: mockChallans, vehicleNumber: 'ABC', phoneNumber: '123' }
        });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        await waitFor(() => expect(screen.getByText('Complete Payment')).toBeInTheDocument());

        const payButton = screen.queryByText('Complete Payment')?.closest('button');
        fireEvent.click(payButton!);

        await waitFor(() => {
            expect(createPaymentOrder).toHaveBeenCalled();
            expect((window as any).Razorpay).toHaveBeenCalled();
        });
    });

    it('handles error in fetchFees', async () => {
        (calculatePaymentFees as any).mockRejectedValue(new Error('Fetch failed'));
        (useLocation as any).mockReturnValue({
            state: { challans: mockChallans, vehicleNumber: 'ABC', phoneNumber: '123' }
        });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.queryByRole('progressbar') || screen.queryByRole('img', { hidden: true })).not.toBeInTheDocument();
        });
        // Error is logged to console
    });

    it('handles error in createPaymentOrder', async () => {
        (createPaymentOrder as any).mockRejectedValue({
            response: { data: { detail: 'Order failed' } }
        });

        (useLocation as any).mockReturnValue({
            state: { challans: mockChallans, vehicleNumber: 'ABC', phoneNumber: '123' }
        });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        await waitFor(() => expect(screen.getByText('Complete Payment')).toBeInTheDocument());
        fireEvent.click(screen.getByText('Complete Payment').closest('button')!);

        await waitFor(() => {
            expect(screen.getByText('Complete Payment')).toBeEnabled();
        });
        // toast.error and console.error are called
    });

    it('handles payment with custom currency and no phone number', async () => {
        (createPaymentOrder as any).mockResolvedValue({
            order_id: 'test_order',
            amount: 88000,
            currency: 'USD',
        });

        (useLocation as any).mockReturnValue({
            state: { challans: mockChallans, vehicleNumber: 'ABC' } // No phoneNumber
        });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        await waitFor(() => expect(screen.getByText('Complete Payment')).toBeInTheDocument());
        fireEvent.click(screen.getByText('Complete Payment').closest('button')!);

        await waitFor(() => {
            expect((window as any).Razorpay).toHaveBeenCalledWith(expect.objectContaining({
                currency: 'USD',
                prefill: expect.objectContaining({ contact: undefined })
            }));
        });
    });

    it('handles generic error in createPaymentOrder', async () => {
        (createPaymentOrder as any).mockRejectedValue(new Error('Generic fail'));

        (useLocation as any).mockReturnValue({
            state: { challans: mockChallans }
        });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        await waitFor(() => expect(screen.getByText('Complete Payment')).toBeInTheDocument());
        fireEvent.click(screen.getByText('Complete Payment').closest('button')!);

        await waitFor(() => {
            expect(screen.getByText('Complete Payment')).toBeEnabled();
        });
    });

    it('handles back button', async () => {
        (useLocation as any).mockReturnValue({ state: { challans: mockChallans } });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        // "Back" exact match should only be the small button's text
        await waitFor(() => expect(screen.getByText('Back')).toBeInTheDocument());
        fireEvent.click(screen.getByText('Back').closest('button')!);
        expect(mockNavigate).toHaveBeenCalledWith('/all-challans', expect.any(Object));
    });

    it('handles back button from summary', async () => {
        (useLocation as any).mockReturnValue({ state: { challans: mockChallans } });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        await waitFor(() => expect(screen.getByText('Back to Pending Challans')).toBeInTheDocument());
        fireEvent.click(screen.getByText('Back to Pending Challans').closest('button')!);
        expect(mockNavigate).toHaveBeenCalledWith('/all-challans');
    });

    it('renders placeholder or behaves safely when fees are null', async () => {
        (calculatePaymentFees as any).mockRejectedValue(new Error('API Error'));
        (useLocation as any).mockReturnValue({
            state: { challans: mockChallans }
        });
        render(
            <MemoryRouter>
                <ChallanBulkPayment />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.queryByRole('progressbar') || screen.queryByRole('img', { hidden: true })).not.toBeInTheDocument();
        });
        // Component should still render but with missing fee info or empty/NaN if not handled
        // Based on code: span className="font-semibold">₹{fees?.total_additional_fees}</span>
        // It uses optional chaining so it shouldn't crash.
    });
});
