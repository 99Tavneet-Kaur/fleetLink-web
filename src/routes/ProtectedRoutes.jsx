import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoutes = () => {
  const token = window.localStorage.getItem("FleetLinkToken");

  if (token) return <Outlet />;
  return <Navigate to={"/auth/login"} />;
};

export default ProtectedRoutes;
