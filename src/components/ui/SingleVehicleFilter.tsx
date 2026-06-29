import React, { useState } from "react";
import ConfirmDialog from './ConfirmDialog';
import { getVehicleIcon } from "../IconMapFilter";
import { Minus, Trash2 } from "lucide-react";

interface Props {
    options: any[];
    selected: string | null;
    onChange: (vehicleNumber: string | null) => void;
    onRemoveVehicle?: (vehicleId: string) => void;
    onClearAllVehicles?: () => void;
}

const SingleSelectFilter: React.FC<Props> = ({
    options,
    selected,
    onChange,
    onRemoveVehicle,
    onClearAllVehicles,
}) => {
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
    const [confirmAllOpen, setConfirmAllOpen] = useState(false);

    return (
        <div className="space-y-4">
            {/* Selected vehicle */}
            {selected && (
                <div className="text-sm font-semibold text-blue-600">
                    Selected Vehicle: {selected}
                </div>
            )}

            {/* Vehicle list */}
            <div className="flex gap-3 flex-wrap items-center">
                {/* No Filter */}
                <button
                    onClick={() => {
                        if (!selected) return;
                        onChange(null);
                    }}
                    className={`px-4 py-2 rounded-xl border text-sm font-medium ${!selected
                        ? "bg-blue-600 text-white cursor-default"
                        : "bg-card hover:bg-muted text-card-foreground"
                        }`}
                >
                    All
                </button>

                {options.map((vehicle) => {
                    const Icon = getVehicleIcon(vehicle.type_vehicle);
                    const isHovered = hoveredId === vehicle.id;
                    const isSelected = selected === vehicle.vehicle_number;

                    return (
                        <div
                            key={vehicle.id}
                            className="relative"
                            onMouseEnter={() => setHoveredId(vehicle.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            <button
                                onClick={() => {
                                    if (isSelected) return;
                                    onChange(vehicle.vehicle_number);
                                }}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition pr-7 ${isSelected
                                    ? "bg-green-600 text-white cursor-default"
                                    : "bg-card hover:bg-muted text-card-foreground border-border"
                                    }`}
                            >
                                <Icon size={16} />
                            </button>

                            {/* Remove (×) button shown on hover */}
                            {isHovered && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setPendingDeleteId(vehicle.id);
                                        setConfirmOpen(true);
                                    }}
                                    title={`Remove ${vehicle.vehicle_number}`}
                                    className="absolute -top-1.5 -right-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full w-4 h-4 flex items-center justify-center shadow transition"
                                >
                                    <Minus size={10} strokeWidth={3} />
                                </button>
                            )}
                        </div>
                    );
                })}

                {/* Trash button: if a vehicle is selected, delete that vehicle; else, delete all vehicles */}
                {options.length > 0 && (
                    <button
                        onClick={() => {
                            if (selected) {
                                // Find the selected vehicle by vehicle_number
                                const selectedVehicle = options.find(v => v.vehicle_number === selected);
                                if (selectedVehicle) {
                                    setPendingDeleteId(selectedVehicle.id);
                                    setConfirmOpen(true);
                                }
                            } else {
                                setConfirmAllOpen(true);
                            }
                        }}
                        title={selected ? `Delete selected vehicle (${selected})` : "Delete all vehicles"}
                        className="flex items-center justify-center w-10 h-10 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 transition dark:bg-red-950/30 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/40"
                    >
                        <Trash2 size={16} strokeWidth={2} />
                    </button>
                )}
            </div>
        {/* Confirm Dialog for Delete Vehicle */}
        <ConfirmDialog
            open={confirmOpen}
            title="Remove Vehicle"
            description="Are you sure you want to remove this vehicle? This action cannot be undone."
            confirmText="REMOVE"
            cancelText="CANCEL"
            onConfirm={() => {
                setConfirmOpen(false);
                if (pendingDeleteId && onRemoveVehicle) {
                    onRemoveVehicle(pendingDeleteId);
                }
                setPendingDeleteId(null);
            }}
            onCancel={() => {
                setConfirmOpen(false);
                setPendingDeleteId(null);
            }}
        />
        {/* Confirm Dialog for Remove All Vehicles */}
        <ConfirmDialog
            open={confirmAllOpen}
            title="Remove All Vehicles"
            description="Are you sure you want to remove all vehicles? This action cannot be undone."
            confirmText="REMOVE ALL"
            cancelText="CANCEL"
            onConfirm={() => {
                setConfirmAllOpen(false);
                if (onClearAllVehicles) {
                    onClearAllVehicles();
                }
            }}
            onCancel={() => {
                setConfirmAllOpen(false);
            }}
        />
    </div>
    );
};

export default SingleSelectFilter;

