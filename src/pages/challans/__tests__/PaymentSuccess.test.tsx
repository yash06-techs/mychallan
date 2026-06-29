import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import PaymentSuccess from '../PaymentSuccess';

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => vi.fn(),
        useLocation: () => ({ state: {} }),
    };
});

vi.mock('../../../components/AppIcon', () => ({
    default: ({ name }: any) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

vi.mock('../../../components/ui/Button', () => ({
    default: ({ children }: any) => <button>{children}</button>,
}));

describe('PaymentSuccess', () => {
    it('renders without crashing', () => {
        render(
            <MemoryRouter>
                <PaymentSuccess />
            </MemoryRouter>
        );
        expect(document.body).toBeInTheDocument();
    });
});
