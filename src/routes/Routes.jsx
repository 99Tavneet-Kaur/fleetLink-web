import { createBrowserRouter, Navigate } from "react-router-dom";
import GuestRoutes from "./GuestRoutes";
import ProtectedRoutes from "./ProtectedRoutes";
import { lazy } from "react";

const Login = lazy(() => import("../Components/Auth/Login"));
const Register = lazy(() => import("../Components/Auth/Register"));
const Vehicle = lazy(() => import("../Components/vehicles/Vehicle"));
const AddVehicle = lazy(() => import("../Components/vehicles/AddVehicle"));
const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Navigate to={"/auth/login"} />,
    },
    {
      path: "/auth",
      Component: GuestRoutes,
      children: [
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "register",
          element: <Register />,
        },
      ],
    },
    {
      path: "/",
      Component: ProtectedRoutes,
      children: [
        {
          path: "vehicles",
          element: <Vehicle />,
        },
        {
          path: "add-vehicles",
          element: <AddVehicle />,
        },
      ],
    },
  ]
  //   { basename: "/fleet-link" }
);

export default router;
