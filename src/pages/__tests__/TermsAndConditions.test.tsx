import { render, screen } from '@testing-library/react';
import TermsAndConditions from 'pages/TermsAndConditions';
import { describe, it, expect, vi } from 'vitest';

// Mock Material-UI components
vi.mock('@mui/material', () => ({
    Container: ({ children }: any) => <div data-testid="container">{children}</div>,
    Typography: ({ children, variant }: any) => {
        const hTag = variant && variant.startsWith('h') ? variant : 'p';
        const Tag = hTag as any;
        return <Tag>{children}</Tag>;
    },
    Paper: ({ children }: any) => <div>{children}</div>,
    Box: ({ children, className }: any) => <div className={className}>{children}</div>,
    Stack: ({ children }: any) => <div>{children}</div>,
    List: ({ children }: any) => <ul>{children}</ul>,
    ListItem: ({ children }: any) => <li>{children}</li>,
    ListItemIcon: ({ children }: any) => <span>{children}</span>,
    ListItemText: ({ primary }: any) => <span>{primary}</span>,
    Chip: ({ label }: any) => <span>{label}</span>,
}));

// Mock Material-UI icons
vi.mock('@mui/icons-material/GavelOutlined', () => ({
    default: () => <span>GavelIcon</span>,
}));
vi.mock('@mui/icons-material/InfoOutlined', () => ({
    default: () => <span>InfoIcon</span>,
}));
vi.mock('@mui/icons-material/PersonOutline', () => ({
    default: () => <span>PersonIcon</span>,
}));
vi.mock('@mui/icons-material/PaymentsOutlined', () => ({
    default: () => <span>PaymentsIcon</span>,
}));
vi.mock('@mui/icons-material/AccessTimeOutlined', () => ({
    default: () => <span>TimeIcon</span>,
}));
vi.mock('@mui/icons-material/WarningAmberOutlined', () => ({
    default: () => <span>WarningIcon</span>,
}));
vi.mock('@mui/icons-material/AssignmentReturnOutlined', () => ({
    default: () => <span>ReturnIcon</span>,
}));
vi.mock('@mui/icons-material/BalanceOutlined', () => ({
    default: () => <span>BalanceIcon</span>,
}));
vi.mock('@mui/icons-material/ShieldOutlined', () => ({
    default: () => <span>ShieldIcon</span>,
}));

describe('TermsAndConditions', () => {
    it('renders page title', () => {
        render(<TermsAndConditions />);
        const title = screen.getByRole('heading', { level: 3 });
        expect(title).toHaveTextContent(/Terms/i);
        expect(title).toHaveTextContent(/Conditions/i);
    });

    it('renders nature of service section', () => {
        render(<TermsAndConditions />);
        expect(screen.getByText('Nature of Service')).toBeInTheDocument();
        expect(screen.getByText(/platform acts as a facilitator/i)).toBeInTheDocument();
    });

    it('renders user responsibility section', () => {
        render(<TermsAndConditions />);
        expect(screen.getByText('User Responsibility')).toBeInTheDocument();
        expect(screen.getByText(/provide accurate vehicle details/i)).toBeInTheDocument();
    });

    it('renders payment and fees section', () => {
        render(<TermsAndConditions />);
        expect(screen.getByText(/Payment & Fees/i)).toBeInTheDocument();
        expect(screen.getByText(/Service fees are clearly disclosed/i)).toBeInTheDocument();
        expect(screen.getByText(/No hidden charges/i)).toBeInTheDocument();
    });

    it('renders settlement timelines section', () => {
        render(<TermsAndConditions />);
        expect(screen.getByText('Settlement Timelines')).toBeInTheDocument();
        expect(screen.getByText('Authority Response')).toBeInTheDocument();
    });

    it('renders limitation of liability section', () => {
        render(<TermsAndConditions />);
        expect(screen.getByText('Limitation of Liability')).toBeInTheDocument();
        expect(screen.getByText(/Changes in challan amounts/i)).toBeInTheDocument();
    });

    it('renders refund and cancellation section', () => {
        render(<TermsAndConditions />);
        expect(screen.getByText(/Refund & Cancellation/i)).toBeInTheDocument();
        expect(screen.getByText(/NO REFUNDS ONCE CASE SUBMITTED/i)).toBeInTheDocument();
    });

    it('renders governing law section', () => {
        render(<TermsAndConditions />);
        expect(screen.getByText('Governing Law')).toBeInTheDocument();
        expect(screen.getByText(/governed by the laws of India/i)).toBeInTheDocument();
    });
});
