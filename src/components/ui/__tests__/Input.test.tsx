import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Input from '../Input';

describe('Input', () => {
    it('renders with default props', () => {
        render(<Input placeholder="Enter text" />);
        const input = screen.getByPlaceholderText('Enter text');
        expect(input).toBeInTheDocument();
        expect(input).toHaveAttribute('type', 'text');
    });

    it('renders with label', () => {
        render(<Input label="Username" id="username" />);
        const label = screen.getByText('Username');
        const input = screen.getByLabelText('Username');
        expect(label).toBeInTheDocument();
        expect(input).toBeInTheDocument();
    });

    it('renders with error message', () => {
        render(<Input error="Invalid input" />);
        const error = screen.getByText('Invalid input');
        expect(error).toBeInTheDocument();
        expect(error).toHaveClass('text-destructive');
        // Input should have error styling
        const input = screen.getByRole('textbox');
        expect(input).toHaveClass('border-destructive');
    });

    it('renders with description', () => {
        render(<Input description="Helper text" />);
        expect(screen.getByText('Helper text')).toBeInTheDocument();
    });

    it('handles input changes', () => {
        const handleChange = vi.fn();
        render(<Input onChange={handleChange} />);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 'test' } });

        expect(handleChange).toHaveBeenCalled();
        expect(input).toHaveValue('test');
    });

    it('renders required asterisk when required is true', () => {
        render(<Input label="Email" required />);
        expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('renders as checkbox when type is checkbox', () => {
        render(<Input type="checkbox" aria-label="Check me" />);
        const checkbox = screen.getByRole('checkbox', { name: /check me/i });
        expect(checkbox).toBeInTheDocument();
    });

    it('renders as radio when type is radio', () => {
        render(<Input type="radio" aria-label="Select me" />);
        const radio = screen.getByRole('radio', { name: /select me/i });
        expect(radio).toBeInTheDocument();
    });

    it('generates a unique id if not provided', () => {
        render(<Input label="No ID" />);
        const label = screen.getByText('No ID');
        const input = screen.getByLabelText('No ID');
        expect(input.id).toMatch(/^input-/);
        expect(label).toHaveAttribute('for', input.id);
    });

    it('does not show description when error is present', () => {
        render(<Input description="My Description" error="My Error" />);
        expect(screen.queryByText('My Description')).not.toBeInTheDocument();
        expect(screen.getByText('My Error')).toBeInTheDocument();
    });
});
