import { describe, it, expect } from 'vitest';
import { enumFormatToCapitalize } from '../capitalize';

describe('enumFormatToCapitalize', () => {
    it('capitalizes a simple string', () => {
        expect(enumFormatToCapitalize('hello')).toBe('Hello');
    });

    it('capitalizes multiple words separated by underscores', () => {
        expect(enumFormatToCapitalize('hello_world')).toBe('Hello World');
    });

    it('handles empty string', () => {
        expect(enumFormatToCapitalize('')).toBe('');
    });

    it('handles undefined input', () => {
        expect(enumFormatToCapitalize(undefined)).toBe('');
    });

    it('trims whitespace and handles case insensitivity', () => {
        expect(enumFormatToCapitalize('  HELLO_wOrld  ')).toBe('Hello World');
    });

    it('handles multiple underscores and leading/trailing underscores', () => {
        expect(enumFormatToCapitalize('__TRIPLE__UNDERSCORE__')).toBe('Triple Underscore');
    });
});
