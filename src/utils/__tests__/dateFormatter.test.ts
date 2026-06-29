import { describe, it, expect } from 'vitest';
import { formatDate, formatDateTime, formatDateShort, formatDateLong } from '../dateFormatter';

describe('dateFormatter', () => {
    const isoString = '2024-02-12T10:30:00Z';
    const dateObj = new Date(isoString);

    describe('formatDate', () => {
        it('returns N/A for null/undefined', () => {
            expect(formatDate(null)).toBe('N/A');
            expect(formatDate(undefined)).toBe('N/A');
        });

        it('formats ISO string correctly', () => {
            const result = formatDate(isoString);
            expect(result).toMatch(/12 Feb 2024|13 Feb 2024/);
        });

        it('formats Date object correctly', () => {
            const result = formatDate(dateObj);
            expect(result).toMatch(/12 Feb 2024|13 Feb 2024/);
        });

        it('returns Invalid Date for invalid string', () => {
            expect(formatDate('invalid-date')).toBe('Invalid Date');
        });

        it('handles custom format strings', () => {
            expect(formatDate(isoString, 'yyyy-MM-dd')).toBe('2024-02-12');
        });

        it('handles errors gracefully in catch block', () => {
            // format(Invalid Date) throws
            expect(formatDate(new Date('invalid'))).toBe('Invalid Date');
        });

        it('handles empty string', () => {
            expect(formatDate('')).toBe('N/A');
        });
    });

    describe('formatDateTime', () => {
        it('formats as date and time', () => {
            const result = formatDateTime(isoString);
            expect(result).toMatch(/\d{2} Feb 2024, \d{2}:\d{2} [AP]M/);
        });
    });

    describe('formatDateShort', () => {
        it('formats as dd/MM/yyyy', () => {
            expect(formatDateShort(isoString)).toBe('12/02/2024');
        });
    });

    describe('formatDateLong', () => {
        it('formats as d MMMM yyyy', () => {
            expect(formatDateLong(isoString)).toBe('12 February 2024');
        });
    });
});
