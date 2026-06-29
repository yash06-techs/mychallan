import { format, parseISO, isValid } from 'date-fns';

/**
 * Formats a date string or Date object to a human-readable format
 * @param date - Date string (ISO format) or Date object
 * @param formatString - Optional format string (defaults to 'dd MMM yyyy')
 * @returns Formatted date string or fallback text
 */
export const formatDate = (date: string | Date | null | undefined, formatString: string = 'dd MMM yyyy'): string => {
    if (!date) return 'N/A';

    try {
        const dateObj = typeof date === 'string' ? parseISO(date) : date;
        
        if (!isValid(dateObj)) {
            return 'Invalid Date';
        }

        return format(dateObj, formatString);
    } catch (error) {
        console.error('Date formatting error:', error);
        return 'Invalid Date';
    }
};

/**
 * Formats a date to display date and time
 * @param date - Date string (ISO format) or Date object
 * @returns Formatted date and time string (e.g., "04 May 2020, 09:49 AM")
 */
export const formatDateTime = (date: string | Date | null | undefined): string => {
    return formatDate(date, 'dd MMM yyyy, hh:mm a');
};

/**
 * Formats a date to display in short format
 * @param date - Date string (ISO format) or Date object
 * @returns Formatted date string (e.g., "04/05/2020")
 */
export const formatDateShort = (date: string | Date | null | undefined): string => {
    return formatDate(date, 'dd/MM/yyyy');
};

/**
 * Formats a date to display in long format
 * @param date - Date string (ISO format) or Date object
 * @returns Formatted date string (e.g., "4 May 2020")
 */
export const formatDateLong = (date: string | Date | null | undefined): string => {
    return formatDate(date, 'd MMMM yyyy');
};
