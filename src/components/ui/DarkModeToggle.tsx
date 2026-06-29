import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import Icon from '../AppIcon';

interface DarkModeToggleProps {
    className?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'default' | 'navigation';
}

const DarkModeToggle: React.FC<DarkModeToggleProps> = ({ 
    className = '', 
    size = 'md',
    variant = 'default'
}) => {
    const { isDarkMode, toggleDarkMode } = useTheme();

    const sizeClasses = {
        sm: 'w-6 h-6',
        md: 'w-10 h-10',
        lg: 'w-12 h-12'
    };

    const iconSizes = {
        sm: 24,
        md: 20,
        lg: 24
    };

    const isNavigationVariant = variant === 'navigation';
    const iconColorClass = isNavigationVariant ? 'text-muted-foreground' : 'text-white dark:text-foreground';
    const buttonClass = isNavigationVariant 
        ? 'bg-transparent hover:bg-transparent'
        : 'bg-primary/10 hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 backdrop-blur-sm border border-primary/20 dark:border-primary/30';

    return (
        <button
            onClick={toggleDarkMode}
            className={`
                relative inline-flex items-center justify-center
                ${sizeClasses[size]}
                rounded-full
                ${buttonClass}
                transition-all duration-300 ease-in-out
                ${className}
            `}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {/* Sun icon for light mode */}
            <div
                className={`
                    absolute inset-0 flex items-center justify-center
                    transition-all duration-300 ease-in-out
                    ${isDarkMode ? 'opacity-0 scale-0 rotate-90' : 'opacity-100 scale-100 rotate-0'}
                `}
            >
                <Icon 
                    name="Sun" 
                    size={iconSizes[size]} 
                    className={iconColorClass}
                />
            </div>

            {/* Moon icon for dark mode */}
            <div
                className={`
                    absolute inset-0 flex items-center justify-center
                    transition-all duration-300 ease-in-out
                    ${isDarkMode ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 -rotate-90'}
                `}
            >
                <Icon 
                    name="Moon" 
                    size={iconSizes[size]} 
                    className={iconColorClass}
                />
            </div>

            {/* Subtle glow effect - only for default variant */}
            {!isNavigationVariant && (
                <div 
                    className={`
                        absolute inset-0 rounded-full
                        bg-gradient-to-r from-yellow-400/20 to-orange-400/20
                        dark:from-blue-400/20 dark:to-purple-400/20
                        transition-opacity duration-300
                        ${isDarkMode ? 'opacity-100' : 'opacity-0'}
                    `}
                />
            )}
        </button>
    );
};

export default DarkModeToggle;
