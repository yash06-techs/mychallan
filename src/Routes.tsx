import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import HomepageDashboard from "pages/homepage-dashboard";
import AboutUs from "pages/AboutUs";
import HowItWorks from "pages/HowItWorks";
import PhoneVerification from "pages/verification/PhoneVerification";
import OtpVerification from "pages/verification/OtpVerification";
import PendingChallans from "pages/verification/PendingChallans";
import ChallanDetail from "pages/challans/ChallanDetail";
import ChallanPayment from "pages/challans/ChallanPayment";
import ChallanBulkPayment from "pages/challans/ChallanBulkPayment";
import ChallanPaymentOptions from "pages/challans/ChallanPaymentOptions";
import ChallanNetBanking from "pages/challans/ChallanNetBanking";
import PaymentSuccess from "pages/challans/PaymentSuccess";
import MainLayout from "components/layout/MainLayout";
import PrivacyPolicy from "pages/PrivacyPolicy";
import TermsAndConditions from "pages/TermsAndConditions";
import ReturnPolicy from "pages/ReturnPolicy";
import Login from "pages/verification/Login";
import ProtectedRoute from "ProtectedRoute";

/**
 * User Routes - Main user portal
 */
const Routes: React.FC = () => {
    return (
        <BrowserRouter>
            <ErrorBoundary>
                <ScrollToTop />
                <MainLayout>
                    <RouterRoutes>
                        {/* Public Routes */}
                        <Route path="/" element={<HomepageDashboard />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/about" element={<AboutUs />} />
                        <Route path="/how-it-works" element={<HowItWorks />} />
                        <Route path="/verify-phone" element={<PhoneVerification />} />
                        <Route path="/verify-otp" element={<OtpVerification />} />
                        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/return-policy" element={<ReturnPolicy />} />
                        <Route path="/terms-condition" element={<TermsAndConditions />} />

                        {/* Protected Routes */}
                        <Route
                            path="/all-challans"
                            element={
                                <ProtectedRoute>
                                    <PendingChallans />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/challans/:id"
                            element={
                                <ProtectedRoute>
                                    <ChallanDetail />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/challans/pay"
                            element={
                                <ProtectedRoute>
                                    <ChallanBulkPayment />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/challans/:id/pay"
                            element={
                                <ProtectedRoute>
                                    <ChallanPayment />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/challans/:id/payment-options"
                            element={
                                <ProtectedRoute>
                                    <ChallanPaymentOptions />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/challans/:id/netbanking"
                            element={
                                <ProtectedRoute>
                                    <ChallanNetBanking />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/challans/success"
                            element={
                                <ProtectedRoute>
                                    <PaymentSuccess />
                                </ProtectedRoute>
                            }
                        />

                        {/* 404 */}
                        <Route path="*" element={<NotFound />} />
                    </RouterRoutes>
                </MainLayout>
            </ErrorBoundary>
        </BrowserRouter>

    );
};

export default Routes;
