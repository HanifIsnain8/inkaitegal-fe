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
import VerifyEmailPage from "@/pages/auth/VerifyEmailPage";
import RegisterPage from "@/pages/landing/dojo/RegisterPage";
import UserDashboardPage from "@/pages/anggota/UserDashboardPage";
import RegistrationKaratekaPage from "@/pages/admin-dojo/karateka/RegistrationKaratekaPage";
import RegistrationDetail from "@/pages/admin-dojo/karateka/RegistrationDetail";
import MemberTrainingPage from "@/pages/anggota/MemberTrainingPage";
import CoachTrainingPage from "@/pages/pelatih/training/CoachTrainingPage";
import CoachDetailTrainingPage from "@/pages/pelatih/training/CoachDetailTrainingPage";
import MemberCompetitionPage from "@/pages/anggota/competition/MemberCompetitionPage";
import MemberCreateCompetitionPage from "@/pages/anggota/competition/MemberCreateCompetitionPage";
import MemberEditCompetitionPage from "@/pages/anggota/competition/MemberEditCompetitionPage";
import DojoCompetitionPage from "@/pages/admin-dojo/competition/DojoCompetitionPage";
import CoachCompetitionPage from "@/pages/pelatih/Competition/CoachCompetitionPage";
import CoachCreateCompetitionPage from "@/pages/pelatih/Competition/CoachCreateCompetitionPage";
import CoachEditCompetitionPage from "@/pages/pelatih/Competition/CoachEditCompetitionPage";
import VerifyCompetitionPage from "@/pages/admin-dojo/competition/VerifyCompetitionPage";
import UserProfilePage from "@/pages/anggota/profile/UserProfilePage";
import ExamKyuPage from "@/pages/anggota/exam/ExamKyuPage";
import ExamDanPage from "@/pages/anggota/exam/ExamDanPage";
import AdminExamDanPage from "@/pages/admin-dojo/exam/AdminExamDanPage";
import PendaftaranPage from "@/pages/anggota/PendaftaranPage";
import ExaminerExamDetailPage from "@/pages/pelatih/exam/ExaminerExamDetailPage";
import ExaminerExamPage from "@/pages/pelatih/exam/ExaminerExamPage";
import UserNewsListPage from "@/pages/anggota/news/UserNewsListPage";
import VerifyChangeEmailPage from "@/pages/auth/VerifyChangeEmailPage";
import RegisterDojoPage from "@/pages/landing/dojo/RegisterDojoPage";
import RegistrationDojoPage from "@/pages/admin-pengcab/dojo/RegistrationDojoPage";
import VerifyDojoPage from "@/pages/admin-pengcab/dojo/VerifyDojoPage";
import EditRegistrationPage from "@/pages/admin-dojo/EditRegistrationPage";
import AttendanceRecapAiPage from "@/pages/admin-dojo/recap/AttendanceRecapAiPage";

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

      {
        path: "/dojo/register",
        element: <RegisterDojoPage />,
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
        path: "/verify-email",
        element: <VerifyEmailPage />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPasswordPage />,
      },
      {
        path: "/reset-password",
        element: <ResetPasswordPage />,
      },
      {
        path: "/verify-change-email",
        element: <VerifyChangeEmailPage />,
      },
      {
        path: "/dojo/:dojoId/register",
        element: <RegisterPage />,
      },
    ],
  },

  // Admin Pusat
  {
    element: <ProtectedRoute allowedRoles={["ADMIN_PENGCAB"]} />,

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
            path: "/pusat/pendaftaran",
            element: <RegistrationDojoPage />,
          },

          {
            path: "/pusat/pendaftaran/:id",
            element: <VerifyDojoPage />,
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
            path: "/pusat/dojo/latihan/:id",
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
    element: <ProtectedRoute allowedRoles={["ADMIN_DOJO"]} />,

    children: [
      {
        element: <MainLayout />,

        children: [
          // Dashboard
          {
            path: "/dojo/dashboard",
            element: <DashboardDojoPage />,
          },

          {
            path: "/dojo/dashboard/pendaftaran/:id",
            element: <EditRegistrationPage />,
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
            path: "/dojo/ujiandan",
            element: <AdminExamDanPage />,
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
            path: "/dojo/pendaftaran",
            element: <RegistrationKaratekaPage />,
          },

          {
            path: "/dojo/pendaftaran/:id",
            element: <RegistrationDetail />,
          },

          {
            path: "/dojo/kompetisi",
            element: <DojoCompetitionPage />,
          },

          {
            path: "/dojo/kompetisi/verify/:id",
            element: <VerifyCompetitionPage />,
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
            path: "/dojo/rekapai",
            element: <AttendanceRecapAiPage />,
          },

          {
            path: "/dojo/profile",
            element: <ProfilePageDojo />,
          },
        ],
      },
    ],
  },

  //pelatih
  {
    element: <ProtectedRoute allowedRoles={["COACH"]} />,

    children: [
      {
        element: <MainLayout />,

        children: [
          {
            path: "/pelatih/dashboard",
            element: <UserDashboardPage />,
          },
          {
            path: "/pelatih/berita",
            element: <UserNewsListPage />,
          },

          {
            path: "/pelatih/berita/:id",
            element: <DetailNewsPagePusat />,
          },

          {
            path: "/pelatih/dashboard/pendaftaran/:id",
            element: <PendaftaranPage />,
          },

          {
            path: "/pelatih/latihan",
            element: <CoachTrainingPage />,
          },

          {
            path: "/pelatih/latihan/:id",
            element: <CoachDetailTrainingPage />,
          },

          {
            path: "/pelatih/kompetisi",
            element: <CoachCompetitionPage />,
          },

          {
            path: "/pelatih/kompetisi/create",
            element: <CoachCreateCompetitionPage />,
          },

          {
            path: "/pelatih/kompetisi/edit/:id",
            element: <CoachEditCompetitionPage />,
          },

          {
            path: "/pelatih/ujiankyu",
            element: <ExamKyuPage />,
          },

          {
            path: "/pelatih/ujiandan",
            element: <ExamDanPage />,
          },

          {
            path: "/pelatih/penguji",
            element: <ExaminerExamPage />,
          },

          {
            path: "/pelatih/penguji/:id",
            element: <ExaminerExamDetailPage />,
          },

          {
            path: "/pelatih/profile",
            element: <UserProfilePage />,
          },
        ],
      },
    ],
  },

  // Anggota
  {
    element: <ProtectedRoute allowedRoles={["MEMBER"]} />,

    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "/anggota/dashboard",
            element: <UserDashboardPage />,
          },
          {
            path: "/anggota/berita",
            element: <UserNewsListPage />,
          },
          {
            path: "/anggota/berita/:id",
            element: <DetailNewsPagePusat />,
          },
          {
            path: "/anggota/dashboard/pendaftaran/:id",
            element: <PendaftaranPage />,
          },
          {
            path: "/anggota/latihan",
            element: <MemberTrainingPage />,
          },

          {
            path: "/anggota/kompetisi",
            element: <MemberCompetitionPage />,
          },

          {
            path: "/anggota/kompetisi/create",
            element: <MemberCreateCompetitionPage />,
          },

          {
            path: "/anggota/kompetisi/edit/:id",
            element: <MemberEditCompetitionPage />,
          },

          {
            path: "/anggota/ujiankyu",
            element: <ExamKyuPage />,
          },

          {
            path: "/anggota/ujiandan",
            element: <ExamDanPage />,
          },

          {
            path: "/anggota/profile",
            element: <UserProfilePage />,
          },
        ],
      },
    ],
  },
]);

export default router;
