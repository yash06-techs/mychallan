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

const ChallanPaymentOptions: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const params = useParams();
    const state = (location.state || {}) as LocationState;
    const [challan] = useState<any>(state.challan);
    const [activeMethod, setActiveMethod] = useState<'UPI' | 'CARD' | 'NET_BANKING' | 'WALLET'>('UPI');
    const [upiApp, setUpiApp] = useState<string | null>(null);
    const [upiId, setUpiId] = useState('');
    const [upiError, setUpiError] = useState('');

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

    const baseAmount = challan.amount;
    const derivedLegalFee = Math.round(baseAmount * 0.10);
    const derivedGstOnLegal = Math.round(derivedLegalFee * 0.18);
    const derivedTotalPayable = baseAmount + derivedLegalFee + derivedGstOnLegal;
    const totalPayable = state.totalPayable ?? derivedTotalPayable;

    const handleUpiSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!upiApp) {
            setUpiError('Please select a UPI app first.');
            return;
        }
        if (!upiId || !upiId.includes('@')) {
            setUpiError('Please enter a valid UPI ID (e.g., username@bank).');
            return;
        }
        setUpiError('');
        navigate(`/challans/${params.id}/success`, {
            state: {
                challan,
                vehicleNumber: state.vehicleNumber,
                phoneNumber: state.phoneNumber,
                method: 'UPI',
                totalPayable,
                processingIds: state.processingIds ?? [challan.id],
                isBulk: state.isBulk
            }
        });
    };

    return (
        <div className="min-h-[calc(100vh-6rem)] bg-gradient-to-b from-primary/5 to-white py-10">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground mb-1">Complete Payment</h1>
                        <p className="text-sm text-gray-500">
                            Challan <span className="font-mono font-semibold">{challan.id}</span> • Total Payable{' '}
                            <span className="font-semibold text-orange-600">₹{totalPayable}</span>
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

                <div className="bg-card rounded-2xl shadow-lg p-1 md:p-2 flex flex-col md:flex-row gap-0 md:gap-4 border border-border">
                    {/* Left: method list */}
                    <div className="md:w-56 border-b md:border-b-0 md:border-r border-gray-100">
                        <nav className="flex md:flex-col">
                            {[
                                { key: 'UPI', label: 'UPI', icon: 'Smartphone' },
                                { key: 'CARD', label: 'Cards', icon: 'CreditCard' },
                                { key: 'NET_BANKING', label: 'Net Banking', icon: 'Banknote' },
                                { key: 'WALLET', label: 'Wallets', icon: 'Wallet' }
                            ].map((m) => (
                                <button
                                    key={m.key}
                                    type="button"
                                    className={`flex-1 md:flex-none flex items-center gap-2 px-4 py-3 text-sm border-b md:border-b-0 md:border-l-0 md:border-r-0 last:border-b-0 md:last:border-b-0 md:last:border-none ${activeMethod === m.key
                                            ? 'bg-primary/5 text-primary font-semibold'
                                            : 'bg-transparent text-gray-700 hover:bg-gray-50'
                                        }`}
                                    onClick={() => setActiveMethod(m.key as any)}
                                >
                                    <Icon name={m.icon as any} size={16} className="shrink-0" />
                                    <span>{m.label}</span>
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Right: method content */}
                    <div className="flex-1 p-4 md:p-6 space-y-4">
                        {activeMethod === 'UPI' && (
                            <form onSubmit={handleUpiSubmit} className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Icon name="Smartphone" size={20} className="text-primary" />
                                        <div>
                                            <p className="text-sm font-semibold text-foreground">Pay via UPI</p>
                                            <p className="text-xs text-gray-500">Instant payment using any UPI app</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-1 opacity-70">
                                        {['GPay', 'PhonePe', 'Paytm'].map((app) => (
                                            <span key={app} className="px-2 py-0.5 rounded-full bg-gray-100 text-[10px] font-medium">
                                                {app}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    {['GPay', 'PhonePe', 'Paytm'].map((app) => (
                                        <button
                                            key={app}
                                            type="button"
                                            className={`flex-1 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${upiApp === app
                                                    ? 'bg-primary text-primary-foreground border-primary'
                                                    : 'bg-card text-card-foreground border-border hover:bg-muted'
                                                }`}
                                            onClick={() => setUpiApp(app)}
                                        >
                                            {app}
                                        </button>
                                    ))}
                                </div>

                                {upiApp && (
                                    <>
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">UPI ID</label>
                                            <input
                                                type="text"
                                                value={upiId}
                                                onChange={(e) => setUpiId(e.target.value)}
                                                placeholder="username@bank"
                                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            />
                                            {upiError && (
                                                <p className="mt-1 text-xs text-red-600">{upiError}</p>
                                            )}
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full md:w-auto mt-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 flex items-center justify-center gap-2"
                                        >
                                            <span>Pay</span>
                                        </button>
                                    </>
                                )}
                            </form>
                        )}

                        {activeMethod === 'CARD' && (
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <Icon name="CreditCard" size={20} className="text-purple-700" />
                                    <div>
                                        <p className="text-sm font-semibold text-foreground">Pay using Card</p>
                                        <p className="text-xs text-gray-500">Visa, MasterCard, RuPay, Maestro</p>
                                    </div>
                                </div>
                                <div className="grid gap-3 md:grid-cols-2">
                                    <div className="md:col-span-2">
                                        <label className="block text-xs text-gray-500 mb-1">Card Number</label>
                                        <input
                                            type="text"
                                            placeholder="XXXX XXXX XXXX XXXX"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">Expiry</label>
                                        <input
                                            type="text"
                                            placeholder="MM/YY"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">CVV</label>
                                        <input
                                            type="password"
                                            placeholder="***"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        />
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    className="w-full md:w-auto mt-1 px-4 py-2 rounded-lg bg-purple-700 text-white text-sm font-semibold hover:bg-purple-800 flex items-center justify-center gap-2"
                                >
                                    <span>Pay</span>
                                </button>
                            </div>
                        )}

                        {activeMethod === 'NET_BANKING' && (
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <Icon name="Banknote" size={20} className="text-green-700" />
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">Net Banking</p>
                                        <p className="text-xs text-gray-500">Pay directly from your bank account</p>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-600">You will be redirected to the net banking page to complete your payment.</p>
                                <button
                                    type="button"
                                    className="w-full md:w-auto mt-1 px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 flex items-center justify-center gap-2"
                                    onClick={() =>
                                        navigate(`/challans/${params.id}/netbanking`, {
                                            state: {
                                                challan,
                                                vehicleNumber: state.vehicleNumber,
                                                phoneNumber: state.phoneNumber,
                                                totalPayable,
                                                processingIds: state.processingIds ?? [challan.id],
                                                isBulk: state.isBulk
                                            }
                                        })
                                    }
                                >
                                    <span>Pay</span>
                                </button>
                            </div>
                        )}

                        {activeMethod === 'WALLET' && (
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <Icon name="Wallet" size={20} className="text-orange-600" />
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">Wallets</p>
                                        <p className="text-xs text-gray-500">Pay using popular wallets</p>
                                    </div>
                                </div>
                                <div className="grid gap-2 grid-cols-2 md:grid-cols-3">
                                    {['Paytm Wallet', 'Amazon Pay', 'Mobikwik'].map((w) => (
                                        <button
                                            key={w}
                                            type="button"
                                            className="px-3 py-2 rounded-lg border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50"
                                        >
                                            {w}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    className="w-full md:w-auto mt-1 px-4 py-2 rounded-lg bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 flex items-center justify-center gap-2"
                                >
                                    <span>Pay</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChallanPaymentOptions;
