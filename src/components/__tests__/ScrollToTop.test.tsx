import { render } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import ScrollToTop from '../ScrollToTop';

// Mock window.scrollTo
const scrollToMock = vi.fn();
Object.defineProperty(window, 'scrollTo', { value: scrollToMock, writable: true });

// Mock useLocation to simulate route changes
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
    return {
        ...actual,
        useLocation: vi.fn(),
    };
});

describe('ScrollToTop', () => {
    beforeEach(() => {
        scrollToMock.mockClear();
    });

    it('scrolls to top when pathname changes', () => {
        // Initial render
        (useLocation as any).mockReturnValue({ pathname: '/page1' });
        const { rerender } = render(
            <MemoryRouter>
                <ScrollToTop />
            </MemoryRouter>
        );

        expect(scrollToMock).toHaveBeenCalledWith(0, 0);

        // Change pathname
        (useLocation as any).mockReturnValue({ pathname: '/page2' });
        rerender(
            <MemoryRouter>
                <ScrollToTop />
            </MemoryRouter>
        );

        expect(scrollToMock).toHaveBeenCalledTimes(2);
    });
});
