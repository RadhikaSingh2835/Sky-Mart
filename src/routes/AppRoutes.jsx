import React from "react";
import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import AuthLayout from "../layout/AuthLayout";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import HomePage from "../pages/HomePage";
import ShopPage from "../pages/ShopPage";
import AboutPage from "../pages/AboutPage";
import { RouterProvider } from "react-router";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import PublicProtected from "./Protected/PublicProtected";
import MainProtected from "./Protected/MainProtected";
import { addUser } from "../features/authSlice";

let router = createBrowserRouter([
  {
    path: "/",
    element: <PublicProtected />,
    children:[ {
      path: "",
      element: <AuthLayout />,
      children: [
        {
          path: "",
          element: <LoginPage />,
        },
        {
          path: "register",
          element: <RegisterPage />,
        },
      ],
  },
]
  },
  {
    path: "/main",
    element: <MainProtected />,
    children: [
       {
      path: "",
      element: <MainLayout />,
      children: [
        {
          path: "",
          element: <HomePage />,
        },
        {
          path: "shop",
          element: <ShopPage />,
        },
        {
          path: "about",
          element: <AboutPage />,
        }
      ],
    },
    ]
  },
]);

const AppRoutes = () => {
  let dispatch = useDispatch();

  const hydrateUser = () => {
    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedInUser) {
      toast.error("Please login to continue");
      return;
    }
    dispatch(addUser(loggedInUser));
  };

  useEffect(() => {
    hydrateUser();
  }, []);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
