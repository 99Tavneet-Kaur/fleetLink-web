import { Navigate, Outlet } from "react-router-dom";

const GuestRoutes = () => {
  const token = localStorage.getItem("FleetLinkToken");
  if (!token) return <Outlet />;
  return <Navigate to={"/vehicles"} />;
};

export default GuestRoutes;
