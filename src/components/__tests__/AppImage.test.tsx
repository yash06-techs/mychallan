import { render, fireEvent, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AppImage from '../AppImage';

describe('AppImage', () => {
    it('renders image with correct src and alt', () => {
        render(<AppImage src="test.jpg" alt="Test Image" />);
        const img = screen.getByRole('img');
        expect(img).toHaveAttribute('src', 'test.jpg');
        expect(img).toHaveAttribute('alt', 'Test Image');
    });

    it('uses default alt text if not provided', () => {
        render(<AppImage src="test.jpg" />);
        const img = screen.getByRole('img');
        expect(img).toHaveAttribute('alt', 'Image Name');
    });

    it('changes src to fallback image on error', () => {
        render(<AppImage src="invalid.jpg" />);
        const img = screen.getByRole('img');
        fireEvent.error(img);
        expect(img).toHaveAttribute('src', '/assets/images/no_image.png');
    });

    it('applies custom className', () => {
        render(<AppImage src="test.jpg" className="custom-class" />);
        const img = screen.getByRole('img');
        expect(img).toHaveClass('custom-class');
    });
});
