
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import { useAuth } from '../../context/AuthContext';
import { useOtp } from '../../context/OtpContext';
import { verifyOTPWithBackend, loginAndGetOTP } from 'services/auth.service';
import { toast } from 'react-toastify';

/**
 * Location state interface for OTP verification page
 * Receives vehicle number and phone number from phone verification page
 */
interface LocationState {
    vehicleNumber?: string;
    phoneNumber?: string;
}

/**
 * OTP Verification Page - Second step of OTP authentication
 * User enters OTP code, backend validates and returns access token
 */
const OtpVerification: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const state = (location.state || {}) as LocationState;
    const vehicleNumberFromState = state.vehicleNumber;
    const vehicleNumberFromStorage = typeof window !== 'undefined' ? localStorage.getItem('pendingVehicleSearch') : null;
    const vehicleNumber = vehicleNumberFromState || vehicleNumberFromStorage || '';
    const phoneNumber = state.phoneNumber;
    const { otp: contextOtp, token: contextToken, setOtpData } = useOtp();

    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [verifying, setVerifying] = useState(false);
    const [resending, setResending] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0);
    const [showOtpPopup, setShowOtpPopup] = useState(true);
    const { setAuth } = useAuth();

    useEffect(() => {
        if (contextOtp) {
            setShowOtpPopup(true);
        }
    }, [contextOtp]);

    // Cooldown timer for resend OTP
    useEffect(() => {
        if (resendCooldown > 0) {
            const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [resendCooldown]);

    if (!phoneNumber || !contextOtp) {
        navigate('/');
        return null;
    }

    const handleOtpChange = (value: string) => {
        const digitsOnly = value.replace(/\D/g, '').slice(0, 6);
        setOtp(digitsOnly);
        if (error) {
            setError('');
        }
    };

    const handleResendOtp = async () => {
        if (resendCooldown > 0 || resending) return;

        setResending(true);
        setError('');

        try {
            const { otp: newOtp, token: newToken } = await loginAndGetOTP(phoneNumber);
            setOtpData(newOtp, newToken);
            setOtp(''); // Clear current input
            setResendCooldown(30); // 30 second cooldown
            toast.success('OTP resent successfully!');
        } catch (err: any) {
            console.error('Error resending OTP:', err);
            toast.error(err?.message || 'Failed to resend OTP. Please try again.');
        } finally {
            setResending(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const cleanOtp = otp.replace(/\D/g, '');
        if (cleanOtp.length !== 6) {
            setError('Please enter the 6-digit OTP');
            return;
        }

        setVerifying(true);

        try {
            const { access_token, refresh_token, user_id } = await verifyOTPWithBackend(
                cleanOtp,
                phoneNumber
            );

            console.log('Response from backend:', { access_token, refresh_token, user_id }); // Debug log
            const userId = user_id || '';
            console.log('Extracted userId:', userId); // Debug log
            
            setAuth({
                token: access_token,
                userId,
                phoneNumber
            });

            // Get vehicle number from state or localStorage
            const savedVehicleNumber = vehicleNumber || localStorage.getItem('pendingVehicleSearch') || undefined;
            
            // Clear the saved vehicle search after using it
            if (savedVehicleNumber) {
                localStorage.removeItem('pendingVehicleSearch');
            }
            
            navigate('/all-challans', {
                state: {
                    vehicleNumber: savedVehicleNumber,
                    phoneNumber,
                    token: access_token,
                    userId
                },
                replace: true,
            });
        } catch (err: any) {
            console.error('Error verifying OTP:', err);
            toast.error('Invalid otp');
        } finally {
            setVerifying(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-6rem)] flex items-center justify-center bg-gradient-to-b from-primary/5 to-background animate-fade-in">
            {/* OTP Popup at top-center */}
{/*             {showOtpPopup && contextOtp && (
                <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl border-2 border-primary/20 p-6 max-w-md mx-4 transform transition-all duration-300 scale-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Your OTP Code</h3>
                            <button
                                onClick={() => setShowOtpPopup(false)}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                                aria-label="Close OTP popup"
                            >
                                <Icon name="X" size={20} />
                            </button>
                        </div>
                        <div>
                            <p className="text-gray-600 mb-3 text-sm">
                                Use this OTP code to complete verification:
                            </p>
                            <div className="bg-primary/10 border-2 border-primary rounded-lg p-4 text-center">
                                <p className="text-sm text-gray-600 mb-2">OTP Code:</p>
                                <p className="text-3xl font-mono font-bold text-primary tracking-wider">
                                    {contextOtp}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )} */}

            <div className="w-full max-w-md mx-4 bg-card rounded-2xl shadow-xl p-8 transform transition-transform duration-500 hover:-translate-y-1 border border-border">
                <div className="flex items-center gap-3 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Enter OTP</h1>
                        <p className="text-sm text-muted-foreground">
                            Sent to <span className="font-mono font-semibold text-foreground">+91-{phoneNumber}</span>
                        </p>
                    </div>
                </div>

                <p className="text-muted-foreground mb-6 text-sm">
                    Enter the 6-digit one-time password we sent to your mobile number to continue.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1">OTP</label>
                        <input
                            type="tel"
                            value={otp}
                            maxLength={6}
                            onChange={(e) => handleOtpChange(e.target.value)}
                            placeholder="_ _ _  _ _ _"
                            className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-center tracking-[0.5em] text-lg font-mono bg-card text-foreground placeholder:text-muted-foreground"
                        />
                        {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={verifying}
                        className="w-full mt-2 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                        {verifying ? (
                            <>
                                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                                <span>Verifying...</span>
                            </>
                        ) : (
                            <>
                                <Icon name="CheckCircle" size={18} />
                                <span>Verify OTP</span>
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <button
                        type="button"
                        disabled={resending || resendCooldown > 0}
                        className="flex items-center gap-1 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleResendOtp}
                    >
                        {resending ? (
                            <>
                                <div className="animate-spin h-3 w-3 border-2 border-primary border-t-transparent rounded-full"></div>
                                <span>Sending...</span>
                            </>
                        ) : resendCooldown > 0 ? (
                            <>
                                <Icon name="Clock" size={12} />
                                <span>Resend in {resendCooldown}s</span>
                            </>
                        ) : (
                            <>
                                <Icon name="RotateCcw" size={12} />
                                <span>Resend OTP</span>
                            </>
                        )}
                    </button>
                    {vehicleNumber && (
                        <span className="flex items-center gap-1">
                            <Icon name="Car" size={12} />
                            <span className="font-mono font-semibold text-primary text-sm">{vehicleNumber}</span>
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OtpVerification;
