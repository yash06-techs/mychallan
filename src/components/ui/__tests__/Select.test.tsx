import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Select, { SelectOption } from '../Select';

describe('Select', () => {
    const options: SelectOption[] = [
        { value: 'opt1', label: 'Option 1' },
        { value: 'opt2', label: 'Option 2' },
        { value: 'opt3', label: 'Option 3', disabled: true },
    ];

    const getCustomListbox = () => {
        const listboxes = screen.getAllByRole('listbox');
        // Custom dropdown is a div, native select is a select element.
        // In single mode, native 'select' is a 'combobox', so listboxes has only 1 element (custom).
        // In multiple mode, native 'select' is a 'listbox', so listboxes has 2 elements.
        return listboxes.find(el => el.tagName === 'DIV') || listboxes[0];
    };

    it('renders with default props', () => {
        render(<Select options={options} />);
        expect(screen.getByText('Select an option')).toBeInTheDocument();
        // Native select should be present but hidden
        expect(screen.getByRole('combobox', { hidden: true })).toBeInTheDocument();
    });

    it('opens dropdown on click', () => {
        render(<Select options={options} />);
        const trigger = screen.getByRole('button');
        fireEvent.click(trigger);

        const listbox = getCustomListbox();
        expect(within(listbox).getByText('Option 1')).toBeVisible();
        expect(within(listbox).getByText('Option 2')).toBeVisible();
    });

    it('selects an option (single mode)', () => {
        const handleChange = vi.fn();
        render(<Select options={options} onChange={handleChange} />);

        fireEvent.click(screen.getByRole('button')); // Open

        const listbox = getCustomListbox();
        fireEvent.click(within(listbox).getByText('Option 1')); // Select visible one

        expect(handleChange).toHaveBeenCalledWith('opt1');

        // Dropdown should close
        // In single mode, check if listbox is gone.
        // Note: getByRole('listbox') might throw if native is gone? No native is always there.
        // But native is combobox in single mode. So queryByRole SHOULD verify custom one is gone.
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('selects multiple options (multiple mode)', () => {
        const handleChange = vi.fn();
        render(<Select options={options} multiple value={['opt1']} onChange={handleChange} />);

        fireEvent.click(screen.getByRole('button')); // Open
        const listbox = getCustomListbox();

        // Option 2 is not selected yet
        fireEvent.click(within(listbox).getByText('Option 2'));

        // Should call with existing + new
        expect(handleChange).toHaveBeenCalledWith(['opt1', 'opt2']);

        // Option 1 is selected
        // Click the one in the dropdown
        fireEvent.click(within(listbox).getByText('Option 1'));

        expect(handleChange).toHaveBeenCalledWith([]);
    });

    it('filters options when searchable', () => {
        render(<Select options={options} searchable />);

        fireEvent.click(screen.getByRole('button')); // Open

        const searchInput = screen.getByPlaceholderText('Search options...');
        fireEvent.change(searchInput, { target: { value: 'Option 2' } });

        const listbox = getCustomListbox();
        expect(within(listbox).getByText('Option 2')).toBeVisible();

        // Option 1 should be filtered out from dropdown
        expect(within(listbox).queryByText('Option 1')).not.toBeInTheDocument();
    });

    it('does not select disabled options', () => {
        const handleChange = vi.fn();
        render(<Select options={options} onChange={handleChange} />);

        fireEvent.click(screen.getByRole('button'));
        const listbox = getCustomListbox();

        fireEvent.click(within(listbox).getByText('Option 3'));

        expect(handleChange).not.toHaveBeenCalled();
    });

    it('clears selection when clearable', () => {
        const handleChange = vi.fn();
        render(<Select options={options} value="opt1" clearable onChange={handleChange} />);

        const clearButton = screen.getByRole('button', { name: 'Clear selection' });
        expect(clearButton).toBeInTheDocument();

        fireEvent.click(clearButton);
        expect(handleChange).toHaveBeenCalledWith('');
    });

    it('shows loading state', () => {
        const { container } = render(<Select options={options} loading />);
        expect(container.querySelector('.animate-spin')).toBeInTheDocument();
    });

    it('renders with label and required indicator', () => {
        render(<Select options={options} label="My Label" required />);
        expect(screen.getByText('My Label')).toBeInTheDocument();
        expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('applies error styles when error prop is provided', () => {
        render(<Select options={options} label="My Label" error="Error message" />);
        const label = screen.getByText('My Label');
        expect(label).toHaveClass('text-destructive');
    });

    it('toggles dropdown with Enter and Space keys', () => {
        render(<Select options={options} />);
        const trigger = screen.getByRole('button');

        // Space key
        fireEvent.keyDown(trigger, { key: ' ' });
        expect(getCustomListbox()).toBeInTheDocument();
        fireEvent.keyDown(trigger, { key: ' ' });
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

        // Enter key
        fireEvent.keyDown(trigger, { key: 'Enter' });
        expect(getCustomListbox()).toBeInTheDocument();
        fireEvent.keyDown(trigger, { key: 'Enter' });
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('does not open when disabled', () => {
        render(<Select options={options} disabled />);
        const trigger = screen.getByRole('button');
        fireEvent.click(trigger);
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(trigger).toHaveAttribute('tabIndex', '-1');
    });

    it('handles multiple selection with empty initial value', () => {
        const handleChange = vi.fn();
        render(<Select options={options} multiple onChange={handleChange} />);

        fireEvent.click(screen.getByRole('button'));
        const listbox = getCustomListbox();
        fireEvent.click(within(listbox).getByText('Option 1'));

        expect(handleChange).toHaveBeenCalledWith(['opt1']);
    });

    it('handles clearing in multiple mode', () => {
        const handleChange = vi.fn();
        render(<Select options={options} multiple value={['opt1']} clearable onChange={handleChange} />);

        const clearButton = screen.getByRole('button', { name: 'Clear selection' });
        fireEvent.click(clearButton);
        expect(handleChange).toHaveBeenCalledWith([]);
    });

    it('displays multiple selected values correctly', () => {
        render(<Select options={options} multiple value={['opt1', 'opt2']} />);
        expect(screen.getByText('2 items selected')).toBeInTheDocument();
    });

    it('handles search term changes and matches by value', () => {
        render(<Select options={options} searchable />);
        fireEvent.click(screen.getByRole('button'));

        const searchInput = screen.getByPlaceholderText('Search options...');

        const listbox = screen.getByRole('listbox');

        // Search by label
        fireEvent.change(searchInput, { target: { value: 'Option 2' } });
        expect(within(listbox).getByText('Option 2')).toBeVisible();
        expect(within(listbox).queryByText('Option 1')).not.toBeInTheDocument();

        // Search by value
        fireEvent.change(searchInput, { target: { value: 'opt1' } });
        expect(within(listbox).getByText('Option 1')).toBeVisible();
    });

    it('shows "No options found" when search results are empty', () => {
        render(<Select options={options} searchable />);
        fireEvent.click(screen.getByRole('button'));
        fireEvent.change(screen.getByPlaceholderText('Search options...'), { target: { value: 'Non-existent' } });
        expect(screen.getByText('No options found')).toBeInTheDocument();
    });

    it('shows "No options available" when options list is empty', () => {
        render(<Select options={[]} />);
        fireEvent.click(screen.getByRole('button'));
        expect(screen.getByText('No options available')).toBeInTheDocument();
    });

    it('uses custom id when provided', () => {
        render(<Select options={options} id="custom-id" label="Test Label" />);
        expect(screen.getByRole('button')).toHaveAttribute('id', 'custom-id');
        expect(screen.getByText('Test Label')).toHaveAttribute('for', 'custom-id');
    });

    it('handles multiple selection display for 1 item', () => {
        render(<Select options={options} multiple value={['opt1']} />);
        const trigger = screen.getByRole('button');
        expect(within(trigger).getByText('Option 1')).toBeInTheDocument();
    });

    it('returns placeholder in multiple mode when value is invalid', () => {
        render(<Select options={options} multiple value={['non-existent']} />);
        expect(screen.getByText('Select an option')).toBeInTheDocument();
    });

    it('renders option descriptions', () => {
        const optionsWithDesc = [
            { value: 'opt1', label: 'Option 1', description: 'Description 1' }
        ];
        render(<Select options={optionsWithDesc} />);
        fireEvent.click(screen.getByRole('button'));
        expect(screen.getByText('Description 1')).toBeInTheDocument();
    });

    it('renders field description when no error is present', () => {
        render(<Select options={options} description="Field description" />);
        expect(screen.getByText('Field description')).toBeInTheDocument();
    });

    it('hides clear button when loading', () => {
        render(<Select options={options} value="opt1" clearable loading />);
        expect(screen.queryByRole('button', { name: 'Clear selection' })).not.toBeInTheDocument();
    });

    it('calls onOpenChange when toggled', () => {
        const handleOpenChange = vi.fn();
        render(<Select options={options} onOpenChange={handleOpenChange} />);
        const trigger = screen.getByRole('button');

        fireEvent.click(trigger);
        expect(handleOpenChange).toHaveBeenCalledWith(true);

        fireEvent.click(trigger);
        expect(handleOpenChange).toHaveBeenCalledWith(false);
    });

    it('handles single value search', () => {
        render(<Select options={options} searchable value="opt2" />);
        fireEvent.click(screen.getByRole('button'));
        fireEvent.change(screen.getByPlaceholderText('Search options...'), { target: { value: 'opt2' } });
        const listbox = getCustomListbox();
        expect(within(listbox).getByText('Option 2')).toBeVisible();
    });
});
