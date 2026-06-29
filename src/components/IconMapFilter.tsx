import { Car, Bike, Bus, Truck, Zap } from "lucide-react";

export const VEHICLE_TYPE_META = {
    car: { icon: Car, label: "Car" },
    bike: { icon: Bike, label: "Bike" },
    scooter: { icon: Bike, label: "Scooter" },
    "e-car": { icon: Zap, label: "Electric Car" },
    "e-bike": { icon: Zap, label: "Electric Bike" },
    truck: { icon: Truck, label: "Truck" },
    bus: { icon: Bus, label: "Bus" },
} as const;

export const getVehicleIcon = (type?: string | null) => {
    switch (type) {
        case "bike":
        case "scooter":
            return Bike;
        case "e-car":
        case "e-bike":
            return Zap;
        case "truck":
            return Truck;
        case "bus":
            return Bus;
        case "car":
        default:
            return Car;
    }
};
