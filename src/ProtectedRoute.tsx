import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const token = localStorage.getItem("authToken");
    const location = useLocation();

    if (!token) {
        // Preserve any state when redirecting to login
        return <Navigate to="/login" replace state={location.state} />;
    }

    return children;
};

export default ProtectedRoute;
