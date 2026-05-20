import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Login from "@/pages/auth/Login";
import MainLayout from "@/components/layout/MainLayout";
import DashboardPusatPage from "@/pages/admin-pusat/DashboardPage";
import DashboardDojoPage from "@/pages/admin-dojo/DashboardPage";
import Home from "@/pages/landing/Home";
import LandingLayout from "@/components/layout/LandingLayout";
import DojoListPage from "@/pages/landing/dojo/DojoList";
import NewsListPage from "@/pages/landing/news/NewsList";
import DojoDetailPage from "@/pages/landing/dojo/DojoDetail";
import NewsDetailPage from "@/pages/landing/news/NewsDetail";

const router = createBrowserRouter([
  {
    element: <LandingLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/dojo",
        element: <DojoListPage />,
      },
      {
        path: "/dojo/:id",
        element: <DojoDetailPage />,
      },
      {
        path: "/berita",
        element: <NewsListPage />,
      },
      {
        path: "/berita/:id",
        element: <NewsDetailPage />,
      },
    ],
  },

  {
    children: [{ path: "/login", element: <Login /> }],
  },

  {
    element: <ProtectedRoute allowedRoles={["admin-pusat"]} />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: "/pusat/dashboard", element: <DashboardPusatPage /> },
        ],
      },
    ],
  },

  {
    element: <ProtectedRoute allowedRoles={["admin-dojo"]} />,
    children: [
      {
        element: <MainLayout />,
        children: [{ path: "/dojo/dashboard", element: <DashboardDojoPage /> }],
      },
    ],
  },
]);

export default router;
