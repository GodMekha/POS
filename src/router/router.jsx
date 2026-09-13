import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layout/mainLayout";
import Dashboard from "../view/dashboard/page/Dashboard";
import Users from "../view/user/page/User";
import Sells from "../view/seller/page/Seller";
import LoginView from "../view/auth/LoginView";
import AuthLayout from "../layout/authLayout"; // Fixed import: Default import + Capitalized
import Category from "../view/stock/category/Category";

const RouterPath = () => {
  const router = createBrowserRouter([
    {
      path: "/login",
      element: <LoginView />
    },
    {
      element: <AuthLayout />, // Fixed JSX: PascalCase component name
      children: [
        {
          path: "/category",
          element: <MainLayout><Category /></MainLayout>,
        },
        {
          path: "/",
          element: (<MainLayout><Dashboard /></MainLayout>),
        },
        {
          path: "/user",
          element: (<MainLayout><Users /></MainLayout>),
        },
        {
          path: "/seller",
          element: (<MainLayout><Sells /></MainLayout>),
        },
        {
          path: "/report",
          element: (<MainLayout>Report</MainLayout>),
        },
        {
          path: "/setting",
          element: (<MainLayout>setting</MainLayout>),
        },
      ]
    },
  ]);

  return <RouterProvider router={router} />;
};

export default RouterPath;