import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Icon from '../../components/AppIcon';

interface LocationState {
    challan?: any;
    vehicleNumber?: string;
    phoneNumber?: string;
    totalPayable?: number;
    processingIds?: string[];
    isBulk?: boolean;
}

const ChallanNetBanking: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const params = useParams();
    const state = (location.state || {}) as LocationState;
    const challan = state.challan;

    if (!challan) {
        return (
            <div className="min-h-[calc(100vh-6rem)] bg-gradient-to-b from-primary/5 to-white py-10 flex items-center">
                <div className="container mx-auto px-4 max-w-3xl text-center">
                    <p className="text-gray-600 mb-4">Payment info missing. Please start again.</p>
                    <button
                        type="button"
                        onClick={() => navigate('/all-challans')}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
                    >
                        <Icon name="ArrowLeft" size={16} />
                        <span>Back to Challans</span>
                    </button>
                </div>
            </div>
        );
    }

    const baseAmount = challan?.amount ?? 0;
    const legalFee = Math.round(baseAmount * 0.10);
    const gstOnLegal = Math.round(legalFee * 0.18);
    const derivedTotalPayable = baseAmount + legalFee + gstOnLegal;
    const totalPayable = state.totalPayable ?? derivedTotalPayable;

    const [bankName, setBankName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [ifsc, setIfsc] = useState('');
    const [error, setError] = useState('');

    if (!challan) {
        navigate('/all-challans');
        return null;
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!bankName || !accountNumber || !ifsc) {
            setError('Please fill all the fields.');
            return;
        }
        setError('');
        navigate(`/challans/${params.id}/success`, {
            state: {
                challan,
                vehicleNumber: state.vehicleNumber,
                phoneNumber: state.phoneNumber,
                method: 'Net Banking',
                totalPayable,
                processingIds: state.processingIds ?? [challan.id],
                isBulk: state.isBulk
            }
        });
    };

    return (
        <div className="min-h-[calc(100vh-6rem)] bg-gradient-to-b from-primary/5 to-white py-10">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-1">Net Banking Details</h1>
                        <p className="text-sm text-gray-500">
                            Challan: <span className="font-mono font-semibold">{challan.id}</span>
                        </p>
                    </div>
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        <Icon name="ArrowLeft" size={16} />
                        <span>Back</span>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">Bank Name</label>
                        <input
                            type="text"
                            value={bankName}
                            onChange={(e) => setBankName(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="e.g. State Bank of India"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">Account Number</label>
                        <input
                            type="text"
                            value={accountNumber}
                            onChange={(e) => setAccountNumber(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Enter account number"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">IFSC Code</label>
                        <input
                            type="text"
                            value={ifsc}
                            onChange={(e) => setIfsc(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="e.g. SBIN0001234"
                        />
                    </div>

                    {error && <p className="text-xs text-red-600">{error}</p>}

                    <button
                        type="submit"
                        className="w-full mt-2 px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 flex items-center justify-center gap-2"
                    >
                        <span>Submit & Pay</span>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChallanNetBanking;
