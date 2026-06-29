import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import { formatDate } from '../../utils/dateFormatter';

interface LocationState {
    challan?: any;
    vehicleNumber?: string;
    phoneNumber?: string;
}

const ChallanDetail: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const params = useParams();
    const state = (location.state || {}) as LocationState;
    const challan = state.challan;

    if (!challan) {
        navigate('/all-challans');
        return null;
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Pending': return 'bg-yellow-50 text-yellow-600';
            case 'Overdue': return 'bg-red-50 text-red-600';
            case 'Paid': return 'bg-green-50 text-green-600';
            default: return 'bg-gray-50 text-gray-600';
        }
    };

    return (
        <div className="min-h-[calc(100vh-6rem)] bg-gradient-to-b from-primary/5 to-white py-10">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-1">Challan Details</h1>
                        <p className="text-sm text-gray-500">
                            Vehicle: <span className="font-mono font-semibold">{challan.vehicleNumber}</span>
                        </p>
                    </div>
                    <button
                        onClick={() =>
                            navigate('/all-challans', {
                                state: {
                                    vehicleNumber: state.vehicleNumber,
                                    phoneNumber: state.phoneNumber
                                }
                            })
                        }
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        <Icon name="ArrowLeft" size={16} />
                        <span>Back</span>
                    </button>
                </div>

                <div className="grid gap-6">
                    <div className="bg-card rounded-2xl shadow-lg p-6 border border-border">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <Icon name="FileText" size={24} className="text-primary" />
                                <div>
                                    <h2 className="text-xl font-bold text-foreground">{challan.id}</h2>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${getStatusColor(challan.status)}`}>
                                        {challan.status}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Offense Type</p>
                                    <p className="font-semibold text-foreground">{challan.offense}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Issue Description</p>
                                    <p className="text-foreground">{challan.issueDescription}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Location</p>
                                    <p className="text-foreground flex items-center gap-2">
                                        <Icon name="MapPin" size={16} />
                                        {challan.location}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Issue Date</p>
                                    <p className="font-semibold text-foreground">{formatDate(challan.date)}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Due Date</p>
                                    <p className="font-semibold text-foreground">{formatDate(challan.dueDate)}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Issuing Officer</p>
                                    <p className="text-foreground">{challan.officerName} ({challan.badgeNumber})</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card rounded-2xl shadow-lg p-6 flex items-center justify-between border border-border">
                        <div>
                            {challan.status === 'Paid' ? (
                                <>
                                    <p className="text-sm text-muted-foreground mb-1">Challan status</p>
                                    <p className="text-foreground">This challan has already been paid.</p>
                                </>
                            ) : (
                                <>
                                    <p className="text-sm text-muted-foreground mb-1">Ready to pay?</p>
                                    <p className="text-foreground">Proceed to secure payment page to complete this challan.</p>
                                </>
                            )}
                        </div>
                        {challan.status !== 'Paid' && (
                            <button
                                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 flex items-center gap-2"
                                onClick={() => navigate(`/challans/${params.id}/pay`, {
                                    state: {
                                        challan,
                                        vehicleNumber: state.vehicleNumber,
                                        phoneNumber: state.phoneNumber
                                    }
                                })}
                            >
                                <Icon name="CreditCard" size={16} />
                                <span>Go to Payment</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChallanDetail;
