import { RecentChallan } from '../types';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../../../utils/dateFormatter';

interface RecentChallanCardProps {
    challan: RecentChallan;
}

const RecentChallanCard = ({ challan }: RecentChallanCardProps) => {
    const navigate = useNavigate();

    const getStatusConfig = (status: RecentChallan['status']) => {
        switch (status) {
            case 'paid':
                return {
                    bg: 'bg-success/10',
                    text: 'text-success',
                    icon: 'CheckCircle',
                    label: 'Paid',
                };
            case 'overdue':
                return {
                    bg: 'bg-error/10',
                    text: 'text-error',
                    icon: 'AlertCircle',
                    label: 'Overdue',
                };
            default:
                return {
                    bg: 'bg-warning/10',
                    text: 'text-warning',
                    icon: 'Clock',
                    label: 'Pending',
                };
        }
    };

    const statusConfig = getStatusConfig(challan.status);
    
    // Calculate days until due - handle both Date objects and date strings
    const dueDateTime = typeof challan.dueDate === 'string' 
        ? new Date(challan.dueDate).getTime() 
        : challan.dueDate.getTime();
    const daysUntilDue = Math.ceil(
        (dueDateTime - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );

    const handleViewDetails = () => {
        navigate('/challan-details', { state: { challan } });
    };

    const issueDate = typeof challan.issueDate === 'string'
        ? new Date(challan.issueDate).getTime()
        : challan.issueDate.getTime();
    
    const ageInDays = Math.floor(
        (new Date().getTime() - issueDate) / (1000 * 60 * 60 * 24)
    );
    const isOlderThan60Days = ageInDays > 60 && challan.status !== 'paid';

    return (
        <div className={`glass-morphism rounded-xl p-6 hover:shadow-lg transition-all duration-300 ${isOlderThan60Days ? 'border-2 border-red-500 bg-red-50/10' : ''}`}>
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-sm font-medium text-text-primary">
                            {challan.vehicleNumber}
                        </span>
                        <div
                            className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${statusConfig.bg} ${statusConfig.text}`}
                        >
                            <Icon name={statusConfig.icon} size={12} />
                            <span>{statusConfig.label}</span>
                        </div>
                    </div>
                    <p className="text-sm text-text-secondary mb-1">{challan.violationType}</p>
                    <p className="text-xs text-text-secondary flex items-center gap-1">
                        <Icon name="MapPin" size={12} />
                        {challan.location}
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-bold text-text-primary">₹{challan.amount.toLocaleString('en-IN')}</p>
                    {challan.status === 'pending' && daysUntilDue > 0 && (
                        <p className="text-xs text-text-secondary mt-1">
                            Due in {daysUntilDue} {daysUntilDue === 1 ? 'day' : 'days'}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-4 text-xs text-text-secondary">
                    <span className="flex items-center gap-1">
                        <Icon name="Calendar" size={12} />
                        {formatDate(challan.issueDate)}
                    </span>
                    <span className="font-mono">{challan.challanNumber}</span>
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleViewDetails}
                    iconName="ArrowRight"
                    iconPosition="right"
                >
                    View Details
                </Button>
            </div>
            {isOlderThan60Days && (
                <div className="mt-4 flex w-fit items-center gap-2 text-red-600 font-bold bg-red-100 px-3 py-2 rounded-lg border border-red-200">
                    <Icon name="AlertTriangle" size={16} />
                    <span className="text-sm">Needs Immediate Attention</span>
                </div>
            )}
        </div>
    );
};

export default RecentChallanCard;