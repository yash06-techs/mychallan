import { render } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import EducationalContentCard from '../EducationalContentCard';
import { EducationalContent } from '../../types';

vi.mock('../../../../components/AppIcon', () => ({
    default: () => <span>Icon</span>,
}));

describe('EducationalContentCard', () => {
    it('renders without crashing', () => {
        const content: EducationalContent = {
            id: '1',
            title: 'Test Title',
            description: 'Test Description',
            icon: 'Info',
            category: 'Tips',
            readTime: '5 min',
            image: '/test-image.jpg',
            alt: 'Test image',
        };
        render(<EducationalContentCard content={content} />);
        expect(document.body).toBeInTheDocument();
    });
});
