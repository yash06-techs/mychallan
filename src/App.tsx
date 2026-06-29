import React from "react";
import Routes from "./Routes";
import { AuthProvider } from "./context/AuthContext";
import { OtpProvider } from "./context/OtpContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastContainer } from 'react-toastify';

/**
 * Main Application Component
 * Root component that wraps the entire application with necessary context providers
 * 
 * Provider Hierarchy:
 * - ThemeProvider: Manages dark/light mode theme state and preferences
 * - AuthProvider: Manages user authentication state (token, userId, phoneNumber)
 * - OtpProvider: Manages OTP and token from backend for phone authentication
 * - Routes: Handles application routing and page navigation
 */


const App: React.FC = () => {
    return (
        <ThemeProvider>
            <AuthProvider>
                <OtpProvider>
                    <Routes />
                </OtpProvider>
            </AuthProvider>
            <ToastContainer />
        </ThemeProvider>
    );
};

export default App;