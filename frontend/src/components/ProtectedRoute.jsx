// import { useSelector } from "react-redux";
// import { Navigate, useLocation } from "react-router-dom";

// export default function ProtectedRoute({ children }) {
//     const { pathname } = useLocation();
//     const { isAuthenticated } = useSelector(state => state.auth);

//     if(!isAuthenticated && !["/login","/signup"].includes(pathname))
//         return <Navigate to="/login" />;

//     if(isAuthenticated && ["/login","/signup"].includes(pathname))
//         return <Navigate to="/home" />;

//     return children;
// }

// TEMP: Authentication disabled on routes
// This component now just renders children without any checks.

function ProtectedRoute({ children }) {
  return children;
}

export default ProtectedRoute;
