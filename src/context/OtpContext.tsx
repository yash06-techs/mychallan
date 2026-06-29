import React, { createContext, useContext, useState, ReactNode } from 'react';

/**
 * OTP Context - Stores OTP and token between phone verification and OTP verification pages
 */
interface OtpContextType {
    otp: string | null;
    token: string | null;
    setOtpData: (otp: string, token: string) => void;
    clearOtpData: () => void;
}

const OtpContext = createContext<OtpContextType | undefined>(undefined);

export const useOtp = () => {
    const context = useContext(OtpContext);
    if (context === undefined) {
        throw new Error('useOtp must be used within an OtpProvider');
    }
    return context;
};

export const OtpProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [otp, setOtp] = useState<string | null>(null);
    const [token, setToken] = useState<string | null>(null);

    const setOtpData = (otpValue: string, tokenValue: string) => {
        setOtp(otpValue);
        setToken(tokenValue);
    };

    const clearOtpData = () => {
        setOtp(null);
        setToken(null);
    };

    return (
        <OtpContext.Provider value={{ otp, token, setOtpData, clearOtpData }}>
            {children}
        </OtpContext.Provider>
    );
};
