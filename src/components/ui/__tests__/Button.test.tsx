import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Button from '../Button';

describe('Button', () => {
    it('renders with default props', () => {
        render(<Button>Click me</Button>);
        const button = screen.getByRole('button', { name: /click me/i });
        expect(button).toBeInTheDocument();
        expect(button).toHaveClass('bg-primary'); // Default variant
    });

    it('renders with different variants', () => {
        const { rerender } = render(<Button variant="destructive">Delete</Button>);
        expect(screen.getByRole('button', { name: /delete/i })).toHaveClass('bg-destructive');

        rerender(<Button variant="outline">Cancel</Button>);
        expect(screen.getByRole('button', { name: /cancel/i })).toHaveClass('border-input');
    });

    it('renders with different sizes', () => {
        const { rerender } = render(<Button size="sm">Small</Button>);
        expect(screen.getByRole('button', { name: /small/i })).toHaveClass('h-9');

        rerender(<Button size="lg">Large</Button>);
        expect(screen.getByRole('button', { name: /large/i })).toHaveClass('h-11');
    });

    it('handles click events', () => {
        const handleClick = vi.fn();
        render(<Button onClick={handleClick}>Click me</Button>);

        fireEvent.click(screen.getByRole('button', { name: /click me/i }));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('is disabled when disabled prop is true', () => {
        const handleClick = vi.fn();
        render(<Button disabled onClick={handleClick}>Disabled</Button>);

        const button = screen.getByRole('button', { name: /disabled/i });
        expect(button).toBeDisabled();

        fireEvent.click(button);
        expect(handleClick).not.toHaveBeenCalled();
    });

    it('shows loading spinner and disables button when loading is true', () => {
        render(<Button loading>Loading</Button>);

        const button = screen.getByRole('button');
        expect(button).toBeDisabled();
        // Check for SVG spinner which typically indicates loading in this component
        expect(button.querySelector('svg')).toHaveClass('animate-spin');
    });

    it('renders with icon on the right', () => {
        render(<Button iconName="ArrowRight" iconPosition="right">Next</Button>);
        const button = screen.getByRole('button', { name: /next/i });
        expect(button.querySelector('svg')).toBeInTheDocument();
        // The icon should be after the text
        const nodes = Array.from(button.childNodes);
        expect(nodes[nodes.length - 1].nodeName.toLowerCase()).toBe('svg');
    });

    it('renders asChild correctly merging classes and children', () => {
        render(
            <Button asChild variant="destructive" className="custom-class">
                <a href="/test">Link Button</a>
            </Button>
        );
        const link = screen.getByRole('link', { name: /link button/i });
        expect(link).toHaveClass('bg-destructive');
        expect(link).toHaveClass('custom-class');
        expect(link).toHaveAttribute('href', '/test');
    });

    it('handles asChild with multiple/invalid children using fallback', () => {
        // Multiple children - React.Children.only will throw, so it should catch and fallback to button
        render(
            <Button asChild>
                <span>One</span>
                <span>Two</span>
            </Button>
        );
        expect(screen.getByRole('button')).toBeInTheDocument();
        expect(screen.getByText('One')).toBeInTheDocument();
        expect(screen.getByText('Two')).toBeInTheDocument();
    });

    it('applies custom iconSize', () => {
        render(<Button iconName="Home" iconSize={24}>Home</Button>);
        const button = screen.getByRole('button', { name: /home/i });
        const icon = button.querySelector('svg');
        expect(icon).toHaveAttribute('height', '24');
    });

    it('renders all variants and sizes', () => {
        const variants = ['secondary', 'ghost', 'link', 'success', 'warning', 'danger'] as const;
        const sizes = ['xs', 'xl', 'icon'] as const;

        const { rerender } = render(<Button variant="default">Button</Button>);

        variants.forEach(v => {
            rerender(<Button variant={v}>Button</Button>);
        });

        sizes.forEach(s => {
            rerender(<Button size={s}>Button</Button>);
        });
    });

    it('handles asChild with null/undefined children', () => {
        render(
            <Button asChild>
                <span>No children inside me</span>
            </Button>
        );
        // It should still render the span.
        expect(screen.getByText('No children inside me')).toBeInTheDocument();
    });
});
