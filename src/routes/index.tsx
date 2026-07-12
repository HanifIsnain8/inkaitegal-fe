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
import DetailNewsPagePusat from "@/pages/admin-pusat/news/DetailNewsPage";
import CreateNewsPagePusat from "@/pages/admin-pusat/news/CreateNewsPage";
import EditNewsPagePusat from "@/pages/admin-pusat/news/EditNewsPage";
import KaratekaPagePusat from "@/pages/admin-pusat/karateka/KaratekaPage";
import DetailKaratekaPagePusat from "@/pages/admin-pusat/karateka/DetailKaratekaPage";
import UserPage from "@/pages/admin-pusat/user/UserPage";
import ProfilePagePusat from "@/pages/admin-pusat/profile/ProfilePage";

// Admin Dojo
import DashboardDojoPage from "@/pages/admin-dojo/DashboardPage";
import NewsPageDojo from "@/pages/admin-dojo/news/NewsPage";
import DetailNewsPageDojo from "@/pages/admin-dojo/news/DetailNewsPage";
import CreateNewsPageDojo from "@/pages/admin-dojo/news/CreateNewsPage";
import EditNewsPageDojo from "@/pages/admin-dojo/news/EditNewsPage";
import KaratekaPage from "@/pages/admin-dojo/karateka/KaratekaPage";
import CreateKaratekaPage from "@/pages/admin-dojo/karateka/CreateKaratekaPage";
import DetailKaratekaPage from "@/pages/admin-dojo/karateka/DetailKaratekaPage";
import EditKaratekaPage from "@/pages/admin-dojo/karateka/EditKaratekaPage";
import TrainingPage from "@/pages/admin-dojo/training/TrainingPage";
import CreateTrainingPage from "@/pages/admin-dojo/training/CreateTrainingPage";
import DetailTrainingPage from "@/pages/admin-dojo/training/DetailTrainingPage";
import EditTrainingPage from "@/pages/admin-dojo/training/EditTrainingPage";
import DetailTrainingPageReadOnly from "@/pages/admin-pusat/training/DetailTrainingPage";
import AttendanceRecapPage from "@/pages/admin-dojo/recap/AttendanceRecapPage";
import ProfilePageDojo from "@/pages/admin-dojo/profile/ProfilePage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/auth/ResetPasswordPage";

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
      {
        path: "/forgot-password",
        element: <ForgotPasswordPage />,
      },
      {
        path: "/reset-password",
        element: <ResetPasswordPage />,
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

          // Karateka
          {
            path: "/pusat/anggota",
            element: <KaratekaPagePusat />,
          },

          {
            path: "/pusat/anggota/:id",
            element: <DetailKaratekaPagePusat />,
          },

          {
            path: "/pusat/jadwal/:id",
            element: <DetailTrainingPageReadOnly />,
          },

          // News
          {
            path: "/pusat/berita",
            element: <NewsPagePusat />,
          },

          {
            path: "/pusat/berita/:id",
            element: <DetailNewsPagePusat />,
          },

          {
            path: "/pusat/berita/create",
            element: <CreateNewsPagePusat />,
          },

          {
            path: "/pusat/berita/edit/:id",
            element: <EditNewsPagePusat />,
          },

          {
            path: "/pusat/user",
            element: <UserPage />,
          },

          {
            path: "/pusat/profile",
            element: <ProfilePagePusat />,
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
            path: "/dojo/berita/:id",
            element: <DetailNewsPageDojo />,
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

          {
            path: "/dojo/jadwal",
            element: <TrainingPage />,
          },

          {
            path: "/dojo/jadwal/create",
            element: <CreateTrainingPage />,
          },

          {
            path: "/dojo/jadwal/:id",
            element: <DetailTrainingPage />,
          },

          {
            path: "/dojo/jadwal/edit/:id",
            element: <EditTrainingPage />,
          },

          {
            path: "/dojo/rekap",
            element: <AttendanceRecapPage />,
          },

          {
            path: "/dojo/profile",
            element: <ProfilePageDojo />,
          },
        ],
      },
    ],
  },
]);

export default router;
