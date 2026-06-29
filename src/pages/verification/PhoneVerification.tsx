import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';

import { useOtp } from '../../context/OtpContext';
import { loginAndGetOTP } from 'services/auth.service';
import { toast } from 'react-toastify';

/**
 * Location state interface for phone verification page
 * Receives vehicle number from previous page (home/vehicle search)
 */
interface LocationState {
    vehicleNumber?: string;
}

/**
 * ============================================================================
 * PHONE VERIFICATION PAGE - STEP 1 of Authentication Flow
 * ============================================================================
 * 
 * This component is the first step in the OTP-based authentication process.
 * 
 * AUTHENTICATION FLOW:
 * ===================
 * 
 * STEP 1: Phone Verification (This Page)
 *   ├─ User enters 10-digit Indian mobile number
 *   ├─ Frontend validates phone number format
 *   ├─ Calls backend API: POST /api/v1/auth/login
 *   ├─ Backend generates OTP and returns: { otp, token? }
 *   ├─ Frontend stores OTP and token in OtpContext
 *   └─ User is automatically navigated to OTP verification page
 * 
 * STEP 2: OTP Verification (Next Page)
 *   ├─ User enters 6-digit OTP code
 *   ├─ Frontend calls backend API: POST /api/v1/auth/verify
 *   ├─ Backend validates OTP and returns: { access_token, refresh_token?, user }
 *   ├─ Frontend stores tokens and user data
 *   └─ User is authenticated and navigated to dashboard
 * 
 * COMPONENT RESPONSIBILITIES:
 * ============================
 * - Display phone number input form
 * - Validate phone number (10 digits, Indian format)
 * - Call loginAndGetOTP() API function
 * - Store OTP and token in OtpContext for next step
 * - Handle errors and display user-friendly messages
 * - Navigate to OTP verification page on success
 * 
 * DATA FLOW:
 * ==========
 * Input:  Vehicle number (from previous page via navigation state)
 * Output: OTP and token stored in OtpContext
 *         Navigation to /verify-otp page
 */
const PhoneVerification: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const state = (location.state || {}) as LocationState;
    const vehicleNumberFromState = state.vehicleNumber;
    const vehicleNumberFromStorage = typeof window !== 'undefined' ? localStorage.getItem('pendingVehicleSearch') : null;
    const vehicleNumber = vehicleNumberFromState || vehicleNumberFromStorage;
    const { setOtpData } = useOtp();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [error, setError] = useState('');
    const [sendingOtp, setSendingOtp] = useState(false);

    // Store vehicle number in localStorage if provided
    useEffect(() => {
        if (vehicleNumber) {
            localStorage.setItem('pendingVehicleSearch', vehicleNumber);
        }
    }, [vehicleNumber]);

    if (!vehicleNumber) {
        navigate('/');
        return null;
    }

    /**
     * Handle phone number input changes
     * @param value - Raw input string from user
     * Removes non-digits and limits to 10 characters
     */
    const handleChange = (value: string) => {
        // Allow only digits and clamp to 10 characters
        const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
        setPhoneNumber(digitsOnly);
        if (error) setError('');
    };

    /**
     * Handle form submission for OTP sending
     * Validates phone number, sends OTP request to backend, and navigates to verification page
     * @param e - Form submit event
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSendingOtp(true);

        const digitsOnly = phoneNumber.replace(/\D/g, '');
        if (digitsOnly.length !== 10) {
            setError('Please enter a valid 10-digit mobile number');
            setSendingOtp(false);
            return;
        }

        try {
            // ============================================================
            // STEP 1: Call backend API to generate OTP
            // ============================================================
            // This makes a POST request to /api/v1/auth/login
            // Backend will:
            //   - Validate the phone number
            //   - Generate a 6-digit OTP
            //   - Return: { otp: "123456", token?: "..." }
            const { otp, token } = await loginAndGetOTP(digitsOnly);

            // ============================================================
            // STEP 2: Store OTP and token in context
            // ============================================================
            // The OTP and token are stored in OtpContext so they can be
            // accessed on the OTP verification page
            // - OTP: Will be displayed in a popup on the next page
            // - Token: May be needed for OTP verification (if backend requires it)
            setOtpData(otp, token);

            // ============================================================
            // STEP 3: Navigate to OTP verification page
            // ============================================================
            // User is automatically taken to the OTP verification page
            // We pass vehicleNumber and phoneNumber via navigation state
            // The OTP and token are already in context, so they're available there
            navigate('/verify-otp', {
                state: {
                    vehicleNumber,      // For display purposes
                    phoneNumber: digitsOnly  // For OTP verification API call
                },
                replace: true  // Replace current history entry (can't go back)
            });
        } catch (err: any) {
            console.error('Error sending OTP:', err);

            // Provide more specific error messages
            let errorMessage = 'Failed to send OTP. Please try again.';

            if (err.message) {
                errorMessage = err.message;
            } else if (err.detail) {
                errorMessage = Array.isArray(err.detail)
                    ? err.detail.map((e: any) => e.msg).join(', ')
                    : err.detail;
            }

            // setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setSendingOtp(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-6rem)] flex items-center justify-center bg-gradient-to-b from-primary/5 to-background animate-fade-in">
            <div className="w-full max-w-md mx-4 bg-card rounded-2xl shadow-xl p-8 transform transition-transform duration-500 hover:-translate-y-1 border border-border">
                <div className="flex items-center gap-3 mb-6">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                    >
                        <Icon name="ArrowLeft" size={18} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Verify your phone</h1>
                        <p className="text-sm text-muted-foreground">Vehicle: <span className="font-mono font-semibold text-foreground">{vehicleNumber}</span></p>
                    </div>
                </div>

                <p className="text-muted-foreground mb-6 text-sm">
                    Enter your mobile number to receive a one-time password (OTP) for secure access to your pending challans.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Mobile number</label>
                        <div className="flex items-center gap-2">
                            <span className="px-3 py-2 rounded-lg bg-muted text-sm font-mono text-foreground border border-input">+91</span>
                            <input
                                type="tel"
                                value={phoneNumber}
                                maxLength={10}
                                onChange={(e) => handleChange(e.target.value)}
                                placeholder="Enter 10-digit mobile number"
                                className="flex-1 px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-base bg-card text-foreground placeholder:text-muted-foreground"
                            />
                        </div>
                        {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={sendingOtp}
                        className="w-full mt-2 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                        {sendingOtp ? (
                            <>
                                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                                <span>Sending OTP...</span>
                            </>
                        ) : (
                            <>
                                <Icon name="Smartphone" size={18} />
                                <span>Send OTP</span>
                            </>
                        )}
                    </button>
                </form>

                <p className="mt-4 text-xs text-muted-foreground flex items-center gap-2">
                    <Icon name="Shield" size={14} />
                    Your mobile number is used only for verification and is kept secure.
                </p>
            </div>
        </div>
    );
};

export default PhoneVerification;
