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
import DashboardPusatPage from "@/pages/admin-pengcab/DashboardPage";
import DojoPage from "@/pages/admin-pengcab/dojo/DojoPage";
import CreateDojoPage from "@/pages/admin-pengcab/dojo/CreateDojoPage";
import DetailDojoPage from "@/pages/admin-pengcab/dojo/DetailDojoPage";
import NewsPagePusat from "@/pages/admin-pengcab/news/NewsPage";
import DetailNewsPagePusat from "@/pages/admin-pengcab/news/DetailNewsPage";
import CreateNewsPagePusat from "@/pages/admin-pengcab/news/CreateNewsPage";
import EditNewsPagePusat from "@/pages/admin-pengcab/news/EditNewsPage";
import KaratekaPagePusat from "@/pages/admin-pengcab/karateka/KaratekaPage";
import DetailKaratekaPagePusat from "@/pages/admin-pengcab/karateka/DetailKaratekaPage";
import UserPage from "@/pages/admin-pengcab/user/UserPage";
import ProfilePagePusat from "@/pages/admin-pengcab/profile/ProfilePage";
import ExamPagePusat from "@/pages/admin-pengcab/exam/ExamPage";
import CreateExamPage from "@/pages/admin-pengcab/exam/CreateExamPage";
import EditExamPage from "@/pages/admin-pengcab/exam/EditExamPage";
import DetailExamPagePusat from "@/pages/admin-pengcab/exam/DetailExamPage";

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
import DetailTrainingPageReadOnly from "@/pages/admin-pengcab/training/DetailTrainingPage";
import AttendanceRecapPage from "@/pages/admin-dojo/recap/AttendanceRecapPage";
import ProfilePageDojo from "@/pages/admin-dojo/profile/ProfilePage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/auth/ResetPasswordPage";
import ExamPageDojo from "@/pages/admin-dojo/exam/ExamPage";
import DetailExamPageDojo from "@/pages/admin-dojo/exam/DetailExamPage";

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
    element: <ProtectedRoute allowedRoles={["admin-pengcab"]} />,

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
            path: "/pusat/latihan/:id",
            element: <DetailTrainingPageReadOnly />,
          },

          // Exam
          {
            path: "/pusat/ujian",
            element: <ExamPagePusat />,
          },

          {
            path: "/pusat/ujian/create",
            element: <CreateExamPage />,
          },

          {
            path: "/pusat/ujian/:id",
            element: <DetailExamPagePusat />,
          },

          {
            path: "/pusat/ujian/edit/:id",
            element: <EditExamPage />,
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
            path: "/dojo/ujian",
            element: <ExamPageDojo />,
          },

          {
            path: "/dojo/ujian/:id",
            element: <DetailExamPageDojo />,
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
            path: "/dojo/latihan",
            element: <TrainingPage />,
          },

          {
            path: "/dojo/latihan/create",
            element: <CreateTrainingPage />,
          },

          {
            path: "/dojo/latihan/:id",
            element: <DetailTrainingPage />,
          },

          {
            path: "/dojo/latihan/edit/:id",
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
