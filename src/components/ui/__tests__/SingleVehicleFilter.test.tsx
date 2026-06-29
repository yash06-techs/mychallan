import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SingleVehicleFilter from '../SingleVehicleFilter';

// Mock IconMapFilter
vi.mock('../../IconMapFilter', () => ({
    getVehicleIcon: () => (props: any) => <svg data-testid="vehicle-icon" {...props} />,
}));

describe('SingleVehicleFilter', () => {
    const mockOptions = [
        { id: 1, vehicle_number: 'KA01AB1234', type_vehicle: 'Car' },
        { id: 2, vehicle_number: 'TN02CD5678', type_vehicle: 'Bike' },
    ];
    const mockOnChange = vi.fn();

    it('renders "All" button and vehicle options', () => {
        render(
            <SingleVehicleFilter
                options={mockOptions}
                selected={null}
                onChange={mockOnChange}
            />
        );

        expect(screen.getByText('All')).toBeInTheDocument();
        expect(screen.getAllByTestId('vehicle-icon')).toHaveLength(2);
    });

    it('highlights "All" when no selection', () => {
        render(
            <SingleVehicleFilter
                options={mockOptions}
                selected={null}
                onChange={mockOnChange}
            />
        );

        const allButton = screen.getByText('All');
        expect(allButton).toHaveClass('bg-blue-600');
    });

    it('calls onChange when vehicle is clicked', () => {
        render(
            <SingleVehicleFilter
                options={mockOptions}
                selected={null}
                onChange={mockOnChange}
            />
        );

        const vehicleButtons = screen.getAllByRole('button');
        // Index 0 is 'All', Index 1 is first vehicle
        fireEvent.click(vehicleButtons[1]);

        expect(mockOnChange).toHaveBeenCalledWith('KA01AB1234');
    });

    it('shows selected vehicle text', () => {
        render(
            <SingleVehicleFilter
                options={mockOptions}
                selected="KA01AB1234"
                onChange={mockOnChange}
            />
        );

        expect(screen.getByText('Selected Vehicle: KA01AB1234')).toBeInTheDocument();
    });

    it('deselects (calls null) when "All" is clicked', () => {
        render(
            <SingleVehicleFilter
                options={mockOptions}
                selected="KA01AB1234"
                onChange={mockOnChange}
            />
        );

        fireEvent.click(screen.getByText('All'));
        expect(mockOnChange).toHaveBeenCalledWith(null);
    });
});
