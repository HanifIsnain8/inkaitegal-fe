import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";
import LandingLayout from "@/components/layout/LandingLayout";

// Auth
import Login from "@/pages/auth/Login";

// Landing Pages
import Home from "@/pages/landing/Home";
import DojoListPage from "@/pages/landing/dojo/DojoList";
import DojoDetailPage from "@/pages/landing/dojo/DojoDetail";
import NewsListPage from "@/pages/landing/news/NewsList";
import NewsDetailPage from "@/pages/landing/news/NewsDetail";

// Admin Pusat
import DashboardPusatPage from "@/pages/admin-pusat/DashboardPage";
import DojoPage from "@/pages/admin-pusat/dojo/DojoPage";
import CreateDojoPage from "@/pages/admin-pusat/dojo/CreateDojoPage";
import DetailDojoPage from "@/pages/admin-pusat/dojo/DetailDojoPage";
import NewsPagePusat from "@/pages/admin-pusat/news/NewsPage";
import CreateNewsPagePusat from "@/pages/admin-pusat/news/CreateNewsPage";
import EditNewsPagePusat from "@/pages/admin-pusat/news/EditNewsPage";

// Admin Dojo
import DashboardDojoPage from "@/pages/admin-dojo/DashboardPage";
import NewsPageDojo from "@/pages/admin-dojo/news/NewsPage";
import CreateNewsPageDojo from "@/pages/admin-dojo/news/CreateNewsPage";
import EditNewsPageDojo from "@/pages/admin-dojo/news/EditNewsPage";
import KaratekaPage from "@/pages/admin-dojo/karateka/KaratekaPage";
import CreateKaratekaPage from "@/pages/admin-dojo/karateka/CreateKaratekaPage";
import DetailKaratekaPage from "@/pages/admin-dojo/karateka/DetailKaratekaPage";
import EditKaratekaPage from "@/pages/admin-dojo/karateka/EditKaratekaPage";

const router = createBrowserRouter([
  // Landing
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

  // Auth
  {
    children: [
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },

  // Admin Pusat
  {
    element: <ProtectedRoute allowedRoles={["admin-pusat"]} />,

    children: [
      {
        element: <MainLayout />,

        children: [
          // Dashboard
          {
            path: "/pusat/dashboard",
            element: <DashboardPusatPage />,
          },

          // Dojo
          {
            path: "/pusat/dojo",
            element: <DojoPage />,
          },

          {
            path: "/pusat/dojo/create",
            element: <CreateDojoPage />,
          },

          {
            path: "/pusat/dojo/:id",
            element: <DetailDojoPage />,
          },

          // News
          {
            path: "/pusat/berita",
            element: <NewsPagePusat />,
          },

          {
            path: "/pusat/berita/create",
            element: <CreateNewsPagePusat />,
          },

          {
            path: "/pusat/berita/edit/:id",
            element: <EditNewsPagePusat />,
          },
        ],
      },
    ],
  },

  // Admin Dojo
  {
    element: <ProtectedRoute allowedRoles={["admin-dojo"]} />,

    children: [
      {
        element: <MainLayout />,

        children: [
          // Dashboard
          {
            path: "/dojo/dashboard",
            element: <DashboardDojoPage />,
          },

          // News
          {
            path: "/dojo/berita",
            element: <NewsPageDojo />,
          },

          {
            path: "/dojo/berita/create",
            element: <CreateNewsPageDojo />,
          },

          {
            path: "/dojo/berita/edit/:id",
            element: <EditNewsPageDojo />,
          },

          {
            path: "/dojo/anggota",
            element: <KaratekaPage />,
          },

          {
            path: "/dojo/anggota/create",
            element: <CreateKaratekaPage />,
          },

          {
            path: "/dojo/anggota/:id",
            element: <DetailKaratekaPage />,
          },

          {
            path: "/dojo/anggota/edit/:id",
            element: <EditKaratekaPage />,
          },
        ],
      },
    ],
  },
]);

export default router;
