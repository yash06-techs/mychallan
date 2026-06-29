import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SearchContextBar from '../SearchContextBar';
import { useLocation, useNavigate } from 'react-router-dom';

// Mock dependencies
vi.mock('react-router-dom', () => ({
    useLocation: vi.fn(),
    useNavigate: vi.fn(),
}));

vi.mock('../AppIcon', () => ({
    default: ({ name }: any) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

vi.mock('./Button', () => ({
    default: ({ children, onClick, ...props }: any) => (
        <button onClick={onClick} {...props}>
            {children}
        </button>
    ),
}));

describe('SearchContextBar', () => {
    const mockNavigate = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        (useNavigate as any).mockReturnValue(mockNavigate);
    });

    it('renders nothing on unrelated routes', () => {
        (useLocation as any).mockReturnValue({ pathname: '/' });
        const { container } = render(<SearchContextBar />);
        expect(container).toBeEmptyDOMElement();
    });

    it('renders search input on dashboard', () => {
        (useLocation as any).mockReturnValue({ pathname: '/homepage-dashboard' });
        render(<SearchContextBar />);

        expect(screen.getByPlaceholderText('Enter vehicle number or challan ID...')).toBeInTheDocument();
        expect(screen.getByText('Search')).toBeInTheDocument();
    });

    it('navigates to search results on search submit', () => {
        (useLocation as any).mockReturnValue({ pathname: '/homepage-dashboard' });
        render(<SearchContextBar />);

        const input = screen.getByPlaceholderText('Enter vehicle number or challan ID...');
        fireEvent.change(input, { target: { value: 'test-query' } });

        fireEvent.click(screen.getByText('Search'));

        expect(mockNavigate).toHaveBeenCalledWith('/challan-search-results', expect.objectContaining({
            state: expect.objectContaining({ query: 'test-query' })
        }));
    });

    it('does not navigate when search query is empty/whitespace', () => {
        (useLocation as any).mockReturnValue({ pathname: '/homepage-dashboard' });
        render(<SearchContextBar />);

        const input = screen.getByPlaceholderText('Enter vehicle number or challan ID...');
        fireEvent.change(input, { target: { value: '   ' } });
        fireEvent.click(screen.getByText('Search'));

        expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('triggers search on Enter key press', () => {
        (useLocation as any).mockReturnValue({ pathname: '/homepage-dashboard' });
        render(<SearchContextBar />);

        const input = screen.getByPlaceholderText('Enter vehicle number or challan ID...');
        fireEvent.change(input, { target: { value: 'DL01AB1234' } });
        fireEvent.keyPress(input, { key: 'Enter', code: 'Enter', charCode: 13 });

        expect(mockNavigate).toHaveBeenCalledWith('/challan-search-results', expect.objectContaining({
            state: expect.objectContaining({ query: 'DL01AB1234' })
        }));
    });

    it('shows suggestions on focus/input', () => {
        (useLocation as any).mockReturnValue({ pathname: '/homepage-dashboard' });
        render(<SearchContextBar />);

        const input = screen.getByPlaceholderText('Enter vehicle number or challan ID...');
        fireEvent.focus(input);
        fireEvent.change(input, { target: { value: 'DL' } });

        expect(screen.getByText('DL01AB1234')).toBeInTheDocument();
    });

    it('selects a suggestion and triggers navigation', () => {
        (useLocation as any).mockReturnValue({ pathname: '/homepage-dashboard' });
        render(<SearchContextBar />);

        const input = screen.getByPlaceholderText('Enter vehicle number or challan ID...');
        fireEvent.change(input, { target: { value: 'DL' } });

        fireEvent.click(screen.getByText('DL01AB1234'));

        expect(mockNavigate).toHaveBeenCalledWith('/challan-search-results', expect.objectContaining({
            state: expect.objectContaining({ query: 'DL01AB1234' })
        }));
    });

    it('closes suggestions when clicking outside', async () => {
        (useLocation as any).mockReturnValue({ pathname: '/homepage-dashboard' });
        render(
            <div>
                <SearchContextBar />
                <button>Outside</button>
            </div>
        );

        const input = screen.getByPlaceholderText('Enter vehicle number or challan ID...');
        fireEvent.change(input, { target: { value: 'DL' } });
        expect(screen.getByText('DL01AB1234')).toBeInTheDocument();

        fireEvent.mouseDown(screen.getByText('Outside'));

        await waitFor(() => {
            expect(screen.queryByText('DL01AB1234')).not.toBeInTheDocument();
        });
    });

    it('renders filters button on search results page', () => {
        (useLocation as any).mockReturnValue({ pathname: '/challan-search-results' });
        render(<SearchContextBar resultCount={5} initialQuery="test" />);

        expect(screen.getByText('Filters')).toBeInTheDocument();
        expect(screen.getByText('5')).toBeInTheDocument(); // Result count
    });

    it('toggles filters panel', () => {
        (useLocation as any).mockReturnValue({ pathname: '/challan-search-results' });
        render(<SearchContextBar />);

        fireEvent.click(screen.getByText('Filters'));

        // Use getAllByText for labels that might appear multiple times
        expect(screen.getAllByText('Status')[0]).toBeInTheDocument();
        expect(screen.getAllByText('Date Range')[0]).toBeInTheDocument();
        expect(screen.getAllByText('Sort By')[0]).toBeInTheDocument();
    });

    it('calls onSearch when filters applied', () => {
        (useLocation as any).mockReturnValue({ pathname: '/challan-search-results' });
        const onSearch = vi.fn();
        render(<SearchContextBar onSearch={onSearch} initialQuery="test" />);

        fireEvent.click(screen.getByText('Filters'));

        // Select status
        // Note: The component uses standard <select> elements
        // The label is "Status" which labels the select? No, it's a div label.
        // We can find by combobox role or by display value if default is shown?
        // Default value is "all" -> "All Status" text in option.

        // Let's use getByDisplayValue or just fire change on the select element directly if we find it.
        // We can find by matching label if associated, but here it's likely just near it.
        // Structure: label "Status", then select.

        // Or access by option text.
        // fireEvent.click(screen.getByText('Apply Filters'));

        // Let's just click 'Apply Filters' to verify onSearch is called with current filters (default).
        fireEvent.click(screen.getByText('Apply Filters'));
        expect(onSearch).toHaveBeenCalled();
    });

    it('calls onSearch when a filter is changed on search results page', () => {
        (useLocation as any).mockReturnValue({ pathname: '/challan-search-results' });
        const onSearch = vi.fn();
        render(<SearchContextBar onSearch={onSearch} initialQuery="abc" />);

        fireEvent.click(screen.getByText('Filters'));
        const selects = screen.getAllByRole('combobox');
        expect(selects.length).toBeGreaterThanOrEqual(3);

        fireEvent.change(selects[0], { target: { value: 'paid' } });
        expect(onSearch).toHaveBeenCalledWith(
            'abc',
            expect.objectContaining({ status: 'paid' })
        );
    });

    it('reset button resets filters and triggers onSearch with defaults', () => {
        (useLocation as any).mockReturnValue({ pathname: '/challan-search-results' });
        const onSearch = vi.fn();
        render(<SearchContextBar onSearch={onSearch} initialQuery="abc" />);

        fireEvent.click(screen.getByText('Filters'));
        fireEvent.click(screen.getByText('Reset'));

        expect(onSearch).toHaveBeenCalledWith('abc', {
            status: 'all',
            dateRange: 'all',
            sortBy: 'date',
        });
    });
});
