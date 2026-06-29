import { describe, it, expect } from 'vitest';
import { getVehicleIcon } from '../IconMapFilter';
import { Car, Bike, Truck, Bus, Zap } from 'lucide-react';

describe('getVehicleIcon', () => {
    it('returns Car icon for "car"', () => {
        expect(getVehicleIcon('car')).toBe(Car);
    });

    it('returns Bike icon for "bike"', () => {
        expect(getVehicleIcon('bike')).toBe(Bike);
    });

    it('returns Bike icon for "scooter"', () => {
        expect(getVehicleIcon('scooter')).toBe(Bike);
    });

    it('returns Zap icon for "e-car"', () => {
        expect(getVehicleIcon('e-car')).toBe(Zap);
    });

    it('returns Zap icon for "e-bike"', () => {
        expect(getVehicleIcon('e-bike')).toBe(Zap);
    });

    it('returns Truck icon for "truck"', () => {
        expect(getVehicleIcon('truck')).toBe(Truck);
    });

    it('returns Bus icon for "bus"', () => {
        expect(getVehicleIcon('bus')).toBe(Bus);
    });

    it('returns Car icon as default for unknown types', () => {
        expect(getVehicleIcon('unknown')).toBe(Car);
        expect(getVehicleIcon(undefined)).toBe(Car);
        expect(getVehicleIcon(null)).toBe(Car);
    });
});
