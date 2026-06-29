export interface QuickStat {
    id: string;
    label: string;
    value: string;
    icon: string;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    color: string;
}

export interface RecentChallan {
    id: string;
    challanNumber: string;
    vehicleNumber: string;
    violationType: string;
    amount: number;
    status: 'pending' | 'paid' | 'overdue';
    issueDate: Date | string;
    dueDate: Date | string;
    location: string;
}

export interface EducationalContent {
    id: string;
    title: string;
    description: string;
    icon: string;
    category: string;
    readTime: string;
    image: string;
    alt: string;
}

export interface VehicleSearchSuggestion {
    vehicleNumber: string;
    vehicleType: string;
    lastSearched: Date;
}

export interface SearchFilters {
    status?: 'all' | 'pending' | 'paid' | 'overdue';
    dateRange?: 'all' | 'week' | 'month' | 'year';
    sortBy?: 'date' | 'amount' | 'status';
}