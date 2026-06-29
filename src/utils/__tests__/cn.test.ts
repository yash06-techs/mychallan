import { describe, it, expect } from 'vitest';
import { cn } from '../cn';

describe('cn utility', () => {
    it('merges class names correctly', () => {
        expect(cn('p-4', 'bg-red-500')).toBe('p-4 bg-red-500');
    });

    it('handles conditional class names', () => {
        expect(cn('p-4', true && 'bg-red-500', false && 'text-white')).toBe('p-4 bg-red-500');
    });

    it('merges tailwind classes using tailwind-merge (overrides)', () => {
        // px-2 should be overridden by px-4
        expect(cn('px-2', 'px-4')).toBe('px-4');
    });

    it('handles objects', () => {
        expect(cn({ 'p-4': true, 'bg-red-500': false })).toBe('p-4');
    });
});
