import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

interface BreadcrumbStep {
    label: string;
    path: string;
    completed: boolean;
}

interface PaymentFlowBreadcrumbsProps {
    onBack?: () => void;
}

const PaymentFlowBreadcrumbs = ({ onBack }: PaymentFlowBreadcrumbsProps) => {
    const location = useLocation();

    const paymentSteps: BreadcrumbStep[] = [
        {
            label: 'Challan Details',
            path: '/challan-details',
            completed: location.pathname === '/payment-method-selection',
        },
        {
            label: 'Payment Method',
            path: '/payment-method-selection',
            completed: false,
        },
    ];

    const isPaymentFlow =
        location.pathname === '/challan-details' || location.pathname === '/payment-method-selection';

    if (!isPaymentFlow) {
        return null;
    }

    const currentStepIndex = paymentSteps.findIndex((step) => step.path === location.pathname);
    const currentStep = paymentSteps[currentStepIndex];

    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            window.history.back();
        }
    };

    return (
        <div className="bg-card border-b border-border sticky top-16 z-90">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between py-4">
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-muted rounded-md transition-all"
                    >
                        <Icon name="ArrowLeft" size={20} />
                        <span className="hidden sm:inline font-medium">Back</span>
                    </button>

                    <div className="hidden md:flex items-center gap-2 flex-1 max-w-2xl mx-8">
                        {paymentSteps.map((step, index) => (
                            <div key={step.path} className="flex items-center flex-1">
                                <div className="flex items-center gap-3 flex-1">
                                    <div
                                        className={`flex items-center justify-center w-8 h-8 rounded-full font-medium text-sm transition-all ${step.completed
                                                ? 'bg-success text-success-foreground'
                                                : step.path === location.pathname
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-muted text-muted-foreground'
                                            }`}
                                    >
                                        {step.completed ? <Icon name="Check" size={16} /> : index + 1}
                                    </div>
                                    <span
                                        className={`font-medium text-sm ${step.path === location.pathname ? 'text-text-primary' : 'text-text-secondary'
                                            }`}
                                    >
                                        {step.label}
                                    </span>
                                </div>
                                {index < paymentSteps.length - 1 && (
                                    <div className="flex-1 h-0.5 mx-4 bg-border">
                                        <div
                                            className={`h-full transition-all duration-300 ${step.completed ? 'bg-success w-full' : 'bg-transparent w-0'
                                                }`}
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="md:hidden flex items-center gap-2 flex-1 justify-center">
                        <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-md">
                            <span className="text-sm font-medium text-text-primary">
                                Step {currentStepIndex + 1} of {paymentSteps.length}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 px-3 py-2 bg-success/10 text-success rounded-md">
                        <Icon name="Lock" size={16} />
                        <span className="hidden sm:inline text-sm font-medium">Secure Payment</span>
                    </div>
                </div>

                <div className="md:hidden pb-4">
                    <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-text-primary">{currentStep?.label}</span>
                            <span className="text-xs text-text-secondary">
                                {currentStepIndex + 1}/{paymentSteps.length}
                            </span>
                        </div>
                        <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                            <div
                                className="h-full bg-primary transition-all duration-300"
                                style={{ width: `${((currentStepIndex + 1) / paymentSteps.length) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentFlowBreadcrumbs;