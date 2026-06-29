import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

import Button from './Button';

interface SearchSuggestion {
    type: 'vehicle' | 'challan';
    value: string;
    label: string;
}

interface SearchFilters {
    status?: 'all' | 'pending' | 'paid' | 'overdue';
    dateRange?: 'all' | 'week' | 'month' | 'year';
    sortBy?: 'date' | 'amount' | 'status';
}

interface SearchContextBarProps {
    onSearch?: (query: string, filters: SearchFilters) => void;
    initialQuery?: string;
    resultCount?: number;
}

const SearchContextBar = ({ onSearch, initialQuery = '', resultCount }: SearchContextBarProps) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState(initialQuery);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState<SearchFilters>({
        status: 'all',
        dateRange: 'all',
        sortBy: 'date',
    });

    const searchRef = useRef<HTMLDivElement>(null);

    const isSearchResultsPage = location.pathname === '/challan-search-results';
    const isDashboardPage = location.pathname === '/homepage-dashboard';

    const suggestions: SearchSuggestion[] = [
        { type: 'vehicle', value: 'DL01AB1234', label: 'DL01AB1234 - Honda City' },
        { type: 'vehicle', value: 'MH02CD5678', label: 'MH02CD5678 - Maruti Swift' },
        { type: 'challan', value: 'CH2024001234', label: 'Challan #CH2024001234' },
        { type: 'challan', value: 'CH2024005678', label: 'Challan #CH2024005678' },
    ];

    const filteredSuggestions = suggestions.filter(
        (suggestion) =>
            searchQuery.length > 0 &&
            (suggestion.value.toLowerCase().includes(searchQuery.toLowerCase()) ||
                suggestion.label.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
                setShowFilters(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = () => {
        if (searchQuery.trim()) {
            if (onSearch) {
                onSearch(searchQuery, filters);
            }
            if (isDashboardPage) {
                navigate('/challan-search-results', { state: { query: searchQuery, filters } });
            }
            setShowSuggestions(false);
        }
    };

    const handleSuggestionClick = (suggestion: SearchSuggestion) => {
        setSearchQuery(suggestion.value);
        setShowSuggestions(false);
        if (onSearch) {
            onSearch(suggestion.value, filters);
        }
        if (isDashboardPage) {
            navigate('/challan-search-results', { state: { query: suggestion.value, filters } });
        }
    };

    const handleFilterChange = (key: keyof SearchFilters, value: string) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        if (isSearchResultsPage && onSearch) {
            onSearch(searchQuery, newFilters);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    if (!isDashboardPage && !isSearchResultsPage) {
        return null;
    }

    return (
        <div
            ref={searchRef}
            className={`relative ${isDashboardPage ? 'w-full max-w-3xl mx-auto' : 'w-full bg-card border-b border-border'
                }`}
        >
            <div className={isDashboardPage ? '' : 'container mx-auto px-4 sm:px-6 lg:px-8 py-4'}>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <div className="relative">
                            <Icon
                                name="Search"
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
                            />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setShowSuggestions(true);
                                }}
                                onFocus={() => setShowSuggestions(true)}
                                onKeyPress={handleKeyPress}
                                placeholder="Enter vehicle number or challan ID..."
                                className="w-full h-12 pl-12 pr-4 bg-background border border-input rounded-md text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                            />
                        </div>

                        {showSuggestions && filteredSuggestions.length > 0 && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-md shadow-lg z-150 animate-fade-in">
                                <div className="py-2">
                                    {filteredSuggestions.map((suggestion, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleSuggestionClick(suggestion)}
                                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors text-left"
                                        >
                                            <Icon
                                                name={suggestion.type === 'vehicle' ? 'Car' : 'FileText'}
                                                size={18}
                                                className="text-text-secondary"
                                            />
                                            <div className="flex-1">
                                                <div className="font-mono text-sm font-medium text-text-primary">
                                                    {suggestion.value}
                                                </div>
                                                <div className="text-xs text-text-secondary">{suggestion.label}</div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex gap-2">
                        {isSearchResultsPage && (
                            <Button
                                variant="outline"
                                onClick={() => setShowFilters(!showFilters)}
                                iconName="SlidersHorizontal"
                                iconPosition="left"
                            >
                                Filters
                            </Button>
                        )}
                        <Button onClick={handleSearch} iconName="Search" iconPosition="left">
                            Search
                        </Button>
                    </div>
                </div>

                {isSearchResultsPage && resultCount !== undefined && (
                    <div className="mt-3 flex items-center justify-between">
                        <p className="text-sm text-text-secondary">
                            Found <span className="font-medium text-text-primary">{resultCount}</span> results
                            {searchQuery && (
                                <>
                                    {' '}
                                    for <span className="font-mono font-medium text-text-primary">{searchQuery}</span>
                                </>
                            )}
                        </p>
                    </div>
                )}

                {showFilters && isSearchResultsPage && (
                    <div className="mt-4 p-4 bg-muted rounded-lg animate-slide-in-right">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-text-primary mb-2">Status</label>
                                <select
                                    value={filters.status}
                                    onChange={(e) => handleFilterChange('status', e.target.value)}
                                    className="w-full h-10 px-3 bg-background border border-input rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="all">All Status</option>
                                    <option value="pending">Pending</option>
                                    <option value="paid">Paid</option>
                                    <option value="overdue">Overdue</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text-primary mb-2">
                                    Date Range
                                </label>
                                <select
                                    value={filters.dateRange}
                                    onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                                    className="w-full h-10 px-3 bg-background border border-input rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="all">All Time</option>
                                    <option value="week">Last Week</option>
                                    <option value="month">Last Month</option>
                                    <option value="year">Last Year</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text-primary mb-2">Sort By</label>
                                <select
                                    value={filters.sortBy}
                                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                                    className="w-full h-10 px-3 bg-background border border-input rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="date">Date</option>
                                    <option value="amount">Amount</option>
                                    <option value="status">Status</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-4 flex justify-end gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setFilters({ status: 'all', dateRange: 'all', sortBy: 'date' });
                                    if (onSearch) {
                                        onSearch(searchQuery, { status: 'all', dateRange: 'all', sortBy: 'date' });
                                    }
                                }}
                            >
                                Reset
                            </Button>
                            <Button
                                size="sm"
                                onClick={() => {
                                    setShowFilters(false);
                                    if (onSearch) {
                                        onSearch(searchQuery, filters);
                                    }
                                }}
                            >
                                Apply Filters
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchContextBar;