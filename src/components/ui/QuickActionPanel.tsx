import { useLocation } from 'react-router-dom';
import { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import * as LucideIcons from 'lucide-react';

interface QuickAction {
    label: string;
    icon?: keyof typeof LucideIcons | null;
    onClick: () => void;
    variant?: 'default' | 'outline' | 'secondary';
    loading?: boolean;
}

interface QuickActionPanelProps {
    onAddVehicle?: () => void;
    onDownloadReceipt?: (receiptId: string) => void;
    onExportHistory?: () => void;
    onBulkPayment?: () => void;
}

const QuickActionPanel = ({
    onAddVehicle,
    onDownloadReceipt,
    onExportHistory,
    onBulkPayment,
}: QuickActionPanelProps) => {
    const location = useLocation();
    const [isExpanded, setIsExpanded] = useState(false);
    const [loadingAction, setLoadingAction] = useState<string | null>(null);

    const isVehicleManagement = location.pathname === '/vehicle-management';
    const isPaymentHistory = location.pathname === '/payment-history';

    const handleAction = async (actionName: string, callback?: () => void) => {
        setLoadingAction(actionName);
        if (callback) {
            await callback();
        }
        setTimeout(() => setLoadingAction(null), 1000);
    };

    const vehicleActions: QuickAction[] = [
        {
            label: 'Add Vehicle',
            icon: 'Plus',
            onClick: () => handleAction('add-vehicle', onAddVehicle),
            variant: 'default',
            loading: loadingAction === 'add-vehicle',
        },
        {
            label: 'Import Vehicles',
            icon: 'Upload',
            onClick: () => handleAction('import-vehicles'),
            variant: 'outline',
            loading: loadingAction === 'import-vehicles',
        },
        {
            label: 'Export List',
            icon: 'Download',
            onClick: () => handleAction('export-list'),
            variant: 'outline',
            loading: loadingAction === 'export-list',
        },
    ];

    const paymentActions: QuickAction[] = [
        {
            label: 'Download Receipt',
            icon: 'FileDown',
            onClick: () => handleAction('download-receipt', () => onDownloadReceipt?.('latest')),
            variant: 'default',
            loading: loadingAction === 'download-receipt',
        },
        {
            label: 'Export History',
            icon: 'Download',
            onClick: () => handleAction('export-history', onExportHistory),
            variant: 'outline',
            loading: loadingAction === 'export-history',
        },
        {
            label: 'Bulk Payment',
            icon: 'CreditCard',
            onClick: () => handleAction('bulk-payment', onBulkPayment),
            variant: 'secondary',
            loading: loadingAction === 'bulk-payment',
        },
    ];

    const currentActions = isVehicleManagement
        ? vehicleActions
        : isPaymentHistory
            ? paymentActions
            : [];

    if (currentActions.length === 0) {
        return null;
    }

    return (
        <>
            <div className="hidden lg:block">
                <div className="glass-morphism rounded-lg p-4 shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-text-primary">Quick Actions</h3>
                        <Icon name="Zap" size={16} className="text-accent" />
                    </div>
                    <div className="space-y-2">
                        {currentActions.map((action, index) => (
                            <Button
                                key={index}
                                variant={action.variant}
                                onClick={action.onClick}
                                loading={action.loading}
                                iconName={action.icon}
                                iconPosition="left"
                                fullWidth
                                className="justify-start"
                            >
                                {action.label}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="lg:hidden fixed bottom-20 right-4 z-90">
                <div className="relative">
                    {isExpanded && (
                        <div className="absolute bottom-16 right-0 w-56 glass-morphism rounded-lg shadow-xl p-3 space-y-2 animate-slide-in-right">
                            {currentActions.map((action, index) => (
                                <Button
                                    key={index}
                                    variant={action.variant}
                                    onClick={() => {
                                        action.onClick();
                                        setIsExpanded(false);
                                    }}
                                    loading={action.loading}
                                    iconName={action.icon}
                                    iconPosition="left"
                                    fullWidth
                                    size="sm"
                                    className="justify-start"
                                >
                                    {action.label}
                                </Button>
                            ))}
                        </div>
                    )}

                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className={`w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center transition-transform ${isExpanded ? 'rotate-45' : ''
                            }`}
                    >
                        <Icon name="Plus" size={24} />
                    </button>
                </div>
            </div>
        </>
    );
};

export default QuickActionPanel;