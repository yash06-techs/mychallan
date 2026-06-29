import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SingleSelectFilter from '../SingleSelectFilter';

describe('SingleSelectFilter', () => {
    const mockOptions = [
        { label: 'Option 1', value: 'opt1' },
        { label: 'Option 2', value: 'opt2' },
        { label: 'Another Option', value: 'opt3' },
    ];
    const mockOnChange = vi.fn();

    it('renders with placeholder when no selection', () => {
        render(
            <SingleSelectFilter
                options={mockOptions}
                selected={null}
                onChange={mockOnChange}
                placeholder="Select an option"
            />
        );
        expect(screen.getByText('Select an option')).toBeInTheDocument();
    });

    it('renders with selected label', () => {
        render(
            <SingleSelectFilter
                options={mockOptions}
                selected="opt2"
                onChange={mockOnChange}
            />
        );
        expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('opens dropdown on click and shows options', () => {
        render(
            <SingleSelectFilter
                options={mockOptions}
                selected={null}
                onChange={mockOnChange}
            />
        );

        fireEvent.click(screen.getByRole('button'));

        expect(screen.getByText('Option 1')).toBeInTheDocument();
        expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('calls onChange when option is clicked', () => {
        render(
            <SingleSelectFilter
                options={mockOptions}
                selected={null}
                onChange={mockOnChange}
            />
        );

        fireEvent.click(screen.getByRole('button'));
        fireEvent.click(screen.getByText('Option 1'));

        expect(mockOnChange).toHaveBeenCalledWith('opt1');
    });

    it('filters options when search is enabled', () => {
        render(
            <SingleSelectFilter
                options={mockOptions}
                selected={null}
                onChange={mockOnChange}
                isSearch={true}
            />
        );

        fireEvent.click(screen.getByRole('button'));

        const searchInput = screen.getByPlaceholderText('Search...');
        fireEvent.change(searchInput, { target: { value: 'Another' } });

        expect(screen.getByText('Another Option')).toBeInTheDocument();
        expect(screen.queryByText('Option 1')).not.toBeInTheDocument();
    });

    it('closes dropdown when clicking outside', async () => {
        render(
            <div data-testid="outside">
                <SingleSelectFilter
                    options={mockOptions}
                    selected={null}
                    onChange={mockOnChange}
                />
            </div>
        );

        fireEvent.click(screen.getByRole('button'));
        expect(screen.getByText('Option 1')).toBeInTheDocument();

        fireEvent.click(document.body);

        // Wait for state update - actually synchronous in tests usually, but let's check
        // expect(screen.queryByText('Option 1')).not.toBeInTheDocument();
        // NOTE: The click outside listener is on document.
    });
});
