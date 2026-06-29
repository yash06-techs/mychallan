import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import { LucideCheckCircle2 } from 'lucide-react';

interface LocationState {
    challan?: any;
    vehicleNumber?: string;
    phoneNumber?: string;
    method?: string;
    totalPayable?: number;
    processingIds?: string[];
    isBulk?: boolean;
}

const PaymentSuccess: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const state = (location.state || {}) as LocationState;
    const challan = state.challan;
    const amountPaid = state.totalPayable ?? challan?.amount ?? 0;

    const processingIds = state.processingIds ?? (challan ? [challan.id] : []);
    const isBulk = state.isBulk;

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted p-4">
            <div className="w-full max-w-xl p-8 md:p-12 text-center animate-fade-in">
                <div className="mb-6 flex justify-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-success/20 rounded-full blur-xl animate-pulse"></div>
                        <LucideCheckCircle2
                            className="w-20 h-20 md:w-28 md:h-28 text-success relative animate-scale-in"
                            strokeWidth={2}
                        />
                    </div>
                </div>

                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 animate-fade-in">
                    Payment Successful!
                </p>
                <button
                    onClick={() =>
                        navigate('/all-challans')
                    }
                    className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
                >
                    Pay Other Challans
                </button>
            </div>
        </div>
    )

    // if (!challan && !isBulk) {
    //     return (
    //         <div className="min-h-[calc(100vh-6rem)] bg-gradient-to-b from-green-50 to-white py-10 flex items-center">
    //             <div className="container mx-auto px-4 max-w-3xl text-center">
    //                 <p className="text-gray-600 mb-4">Payment info missing. Please start again.</p>
    //                 <button
    //                     type="button"
    //                     onClick={() => navigate('/all-challans')}
    //                     className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
    //                 >
    //                     <Icon name="ArrowLeft" size={16} />
    //                     <span>Back to Challans</span>
    //                 </button>
    //             </div>
    //         </div>
    //     );
    // }

    // return (
    //     <div className="min-h-[calc(100vh-6rem)] bg-gradient-to-b from-green-50 to-white py-10">
    //         <div className="container mx-auto px-4 max-w-3xl text-center">
    //             <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
    //                 <Icon name="CheckCircle" size={32} className="text-green-600" />
    //             </div>
    //             <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Successful</h1>
    //             <p className="text-sm text-gray-600 mb-6">
    //                 {isBulk ? (
    //                     <>
    //                         Your payment for <span className="font-semibold">{processingIds.length}</span> challans has been completed
    //                         {state.method && <> via <span className="font-semibold">{state.method}</span></>}.
    //                     </>
    //                 ) : (
    //                     <>
    //                         Your payment for challan <span className="font-mono font-semibold">{challan?.id}</span> has been completed
    //                         {state.method && <> via <span className="font-semibold">{state.method}</span></>}.
    //                     </>
    //                 )}
    //             </p>

    //             <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 text-left">
    //                 <p className="text-sm text-gray-500 mb-1">Total Amount Paid</p>
    //                 <p className="text-2xl font-bold text-orange-600 mb-4">₹{amountPaid}</p>

    //                 {state.vehicleNumber && (
    //                     <p className="text-sm text-gray-600 mb-1">
    //                         Vehicle: <span className="font-mono font-semibold">{state.vehicleNumber}</span>
    //                     </p>
    //                 )}
    //                 {state.phoneNumber && (
    //                     <p className="text-sm text-gray-600">
    //                         Linked Mobile: <span className="font-mono">+91-{state.phoneNumber}</span>
    //                     </p>
    //                 )}
    //             </div>

    //             <div className="flex flex-col sm:flex-row gap-3 justify-center">
    //                 <button
    //                     onClick={() =>
    //                         navigate('/all-challans', {
    //                             state: {
    //                                 vehicleNumber: state.vehicleNumber,
    //                                 phoneNumber: state.phoneNumber,
    //                                 processingIds
    //                             }
    //                         })
    //                     }
    //                     className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
    //                 >
    //                     Pay Other Challans
    //                 </button>
    //                 <button
    //                     onClick={() =>
    //                         navigate('/all-challans', {
    //                             state: {
    //                                 vehicleNumber: state.vehicleNumber,
    //                                 phoneNumber: state.phoneNumber,
    //                                 processingIds,
    //                                 activeTab: 'processing'
    //                             }
    //                         })
    //                     }
    //                     className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50"
    //                 >
    //                     Track Your Challan
    //                 </button>
    //             </div>
    //         </div>
    //     </div>
    // );
};

export default PaymentSuccess;
