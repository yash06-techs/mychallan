import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Icon from '../../components/AppIcon';

interface LocationState {
    challan?: any;
    vehicleNumber?: string;
    phoneNumber?: string;
}

const ChallanPayment: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const params = useParams();
    const state = (location.state || {}) as LocationState;
    const [challan] = useState<any>(state.challan);

    if (!challan) {
        navigate('/all-challans');
        return null;
    }

    const baseAmount = challan.amount;
    const legalFee = Math.round(baseAmount * 0.10);
    const gstOnLegal = Math.round(legalFee * 0.18);
    const totalPayable = baseAmount + legalFee + gstOnLegal;
    const isPaid = challan.status === 'Paid';

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Pending': return 'bg-yellow-50 text-yellow-600';
            case 'Overdue': return 'bg-red-50 text-red-600';
            case 'Paid': return 'bg-green-50 text-green-600';
            default: return 'bg-gray-50 text-gray-600';
        }
    };

    return (
        <div className="min-h-[calc(100vh-6rem)] bg-gradient-to-b from-primary/5 to-background py-10">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground mb-1">Challan Payment</h1>
                        <p className="text-sm text-muted-foreground">
                            Vehicle: <span className="font-mono font-semibold">{challan.vehicleNumber}</span>
                        </p>
                    </div>
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium text-card-foreground hover:bg-muted"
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
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Issue Date</p>
                                    <p className="font-semibold text-foreground">{challan.date}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Due Date</p>
                                    <p className="font-semibold text-foreground">{challan.dueDate}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card rounded-2xl shadow-lg p-6 border border-border">
                        <h3 className="text-xl font-bold text-foreground mb-6">Payment & Tax Regime</h3>
                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between items-center py-2 border-b">
                                <span className="text-muted-foreground">Fine</span>
                                <span className="font-semibold">₹{baseAmount}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b">
                                <span className="text-muted-foreground">Legal Fee</span>
                                <span className="font-semibold">₹{legalFee}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b">
                                <span className="text-muted-foreground">GST on Legal Fee</span>
                                <span className="font-semibold">₹{gstOnLegal}</span>
                            </div>
                            <div className="flex justify-between items-center py-3">
                                <span className="text-base font-semibold text-foreground">Total Payable</span>
                                <span className="text-xl font-bold text-orange-600">₹{totalPayable}</span>
                            </div>
                        </div>

                        {isPaid ? (
                            <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 flex items-center gap-2">
                                <Icon name="CheckCircle" size={18} />
                                <span>This challan is already paid. No further payment is required.</span>
                            </div>
                        ) : (
                            <div className="mt-4 flex justify-end">
                                <button
                                    type="button"
                                    className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 flex items-center gap-2"
                                    onClick={() => navigate(`/challans/${params.id}/payment-options`, {
                                        state: {
                                            challan,
                                            vehicleNumber: state.vehicleNumber,
                                            phoneNumber: state.phoneNumber,
                                            totalPayable
                                        }
                                    })}
                                >
                                    <Icon name="CreditCard" size={16} />
                                    <span>Proceed for Payment</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChallanPayment;
