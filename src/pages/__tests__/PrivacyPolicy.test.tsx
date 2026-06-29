import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PrivacyPolicy from '../PrivacyPolicy';

// Mock Material-UI components
vi.mock('@mui/material', () => ({
    Container: ({ children }: any) => <div data-testid="container">{children}</div>,
    Typography: ({ children, variant }: any) => <div data-variant={variant}>{children}</div>,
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
vi.mock('@mui/icons-material', () => ({
    StorageOutlined: () => <span>StorageIcon</span>,
    AutorenewOutlined: () => <span>AutorenewIcon</span>,
    ShareOutlined: () => <span>ShareIcon</span>,
    GavelOutlined: () => <span>GavelIcon</span>,
    CheckCircleOutline: () => <span>CheckIcon</span>,
    LockOutlined: () => <span>LockIcon</span>,
}));

describe('PrivacyPolicy', () => {
    it('renders page title', () => {
        render(<PrivacyPolicy />);
        expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
    });

    it('renders data collection section', () => {
        render(<PrivacyPolicy />);
        expect(screen.getByText('Data We Collect')).toBeInTheDocument();
        expect(screen.getByText('Vehicle Number')).toBeInTheDocument();
        expect(screen.getByText(/Mobile Number/i)).toBeInTheDocument();
    });

    it('renders data usage section', () => {
        render(<PrivacyPolicy />);
        expect(screen.getByText('How We Use Your Data')).toBeInTheDocument();
        expect(screen.getByText(/Discover and track traffic challans/i)).toBeInTheDocument();
    });

    it('renders data sharing section', () => {
        render(<PrivacyPolicy />);
        expect(screen.getByText('Data Sharing')).toBeInTheDocument();
        expect(screen.getByText('Government Portals')).toBeInTheDocument();
        expect(screen.getByText('Legal Professionals')).toBeInTheDocument();
    });

    it('states no selling of data', () => {
        render(<PrivacyPolicy />);
        expect(screen.getByText(/do NOT sell or rent your personal data/i)).toBeInTheDocument();
    });

    it('renders security and user rights section', () => {
        render(<PrivacyPolicy />);
        expect(screen.getByText(/Data Security & User Rights/i)).toBeInTheDocument();
        expect(screen.getByText('Access your personal data')).toBeInTheDocument();
    });

    it('renders legal compliance section', () => {
        render(<PrivacyPolicy />);
        expect(screen.getByText('Legal Compliance')).toBeInTheDocument();
        expect(screen.getByText(/Information Technology Act/i)).toBeInTheDocument();
    });
});
