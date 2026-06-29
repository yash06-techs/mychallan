import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AppIcon from '../AppIcon';

describe('AppIcon', () => {
    it('renders correctly with default props', () => {
        // Since AppIcon requires a name, we'll provide a valid Lucid icon name
        const { container } = render(<AppIcon name="Activity" />);
        // Check if an SVG element is present, which Lucide icons render as
        const svgElement = container.querySelector('svg');
        expect(svgElement).toBeInTheDocument();
    });

    it('renders fallback HelpCircle when icon name is invalid', () => {
        const { container } = render(<AppIcon name="InvalidIconName" />);
        const svgElement = container.querySelector('svg');
        expect(svgElement).toBeInTheDocument();
        // You might want to add a specific class or data-testid to the fallback icon to identify it uniquely if needed
    });
});
