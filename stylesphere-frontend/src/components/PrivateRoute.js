// components/PrivateRoute.jsx
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
    const isAuthenticated = localStorage.getItem("token"); // Or your auth method

    return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
