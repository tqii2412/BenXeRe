import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthStateContext } from "../../contexts/auth";
import { normalizeRole } from "../../utils/auth";
import Loader from "../loader";

const Protected = ({ children, allowedRoles = [] }) => {
  const { isLoggedIn = false, isAuthReady = false, user = null } = useContext(AuthStateContext);
  let location = useLocation();

  if (!isAuthReady) {
    return <Loader label="Loading..." />;
  }
  
  if (!isLoggedIn) {
    return <Navigate to="/auth" replace state={{ path: location.pathname }} />;
  }
  
  if (!allowedRoles || allowedRoles.length === 0) {
    return children;
  }

  let userRole = normalizeRole(user?.role);

  const normalizedAllowedRoles = allowedRoles.map((role) => normalizeRole(role));
  const normalizedUserRole = normalizeRole(userRole);
  
  console.log(`User role: ${userRole}, Normalized: ${normalizedUserRole}`);
  console.log(`Allowed roles: ${JSON.stringify(allowedRoles)}, Normalized: ${JSON.stringify(normalizedAllowedRoles)}`);
  
  if (!normalizedUserRole || !normalizedAllowedRoles.includes(normalizedUserRole)) {
    console.log(`Access denied: User role '${userRole}' not in allowed roles [${allowedRoles.join(', ')}]`);
    
    if (normalizedUserRole === 'user' || normalizedUserRole === 'customer') {
      return <Navigate to="/" replace />;
    } else if (normalizedUserRole === 'bus_owner' && location.pathname.startsWith('/admin')) {
      return <Navigate to="/bus-owner/dashboard" replace />;
    } else if (normalizedUserRole === 'customer_care' && location.pathname.startsWith('/admin')) {
      return <Navigate to="/customer-care/schedules" replace />;
    } else if (normalizedUserRole === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (normalizedUserRole === 'bus_owner') {
      return <Navigate to="/bus-owner/dashboard" replace />;
    } else {
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default Protected;
