import {
  LayoutDashboard,
  Building2,
  Users,
  Newspaper,
  CalendarDays,
  LogOut,
  User2,
  ClipboardList,
  X,
  UserRound,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = user?.role;
  const [openDialog, setOpenDialog] = useState(false);

  const adminPusatMenus = [
    {
      name: "Dashboard",
      path: "/pusat/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Kelola Dojo",
      path: "/pusat/dojo",
      icon: Building2,
    },
    {
      name: "Daftar Anggota",
      path: "/pusat/anggota",
      icon: UserRound,
    },
    {
      name: "Kelola Ujian Kyu",
      path: "/pusat/ujian",
      icon: ClipboardList,
    },
    {
      name: "Kelola Berita",
      path: "/pusat/berita",
      icon: Newspaper,
    },
    {
      name: "Kelola Pengguna",
      path: "/pusat/user",
      icon: Users,
    },
    {
      name: "profile",
      path: "/pusat/profile",
      icon: User2,
    },
  ];

  const adminDojoMenus = [
    {
      name: "Dashboard",
      path: "/dojo/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Kelola Anggota",
      path: "/dojo/anggota",
      icon: Users,
    },
    {
      name: "Jadwal Latihan",
      path: "/dojo/latihan",
      icon: CalendarDays,
    },
    {
      name: "Rekap Absensi",
      path: "/dojo/rekap",
      icon: ClipboardList,
    },
    {
      name: "Ujian Kyu",
      path: "/dojo/ujian",
      icon: ClipboardList,
    },
    {
      name: "Kelola Berita",
      path: "/dojo/berita",
      icon: Newspaper,
    },
    {
      name: "profile",
      path: "/dojo/profile",
      icon: User2,
    },
  ];

  const menus = role === "admin-pengcab" ? adminPusatMenus : adminDojoMenus;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside
      className={`
    fixed lg:static top-0 left-0 z-50
    h-screen bg-slate-900 text-white
    transition-all
    flex flex-col

    ${
      sidebarOpen
        ? "translate-x-0 w-72"
        : "w-72 -translate-x-full lg:translate-x-0 lg:w-20"
    }
  `}
    >
      {/* Header */}
      <div className="h-16 border-b border-slate-800 flex items-center justify-between px-5">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold">
            I
          </div>

          {sidebarOpen && (
            <div className="ml-3">
              <h1 className="font-bold">INKAI</h1>
              <p className="text-xs text-slate-400">Kota Tegal</p>
            </div>
          )}
        </div>

        <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
          <X size={20} />
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-3 space-y-2">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.path}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg  ${
                  isActive
                    ? "bg-blue-500/15 text-blue-400 border border-blue-500/20"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={20} />

              {sidebarOpen && (
                <span className="text-sm font-medium">{menu.name}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={() => setOpenDialog(true)}
          className="
              flex items-center gap-3 px-4 py-3
              w-full rounded-xl
              text-slate-300
              hover:bg-red-500/15
              hover:text-red-400
              transition-all duration-200
            "
        >
          <LogOut className="w-5 h-5" />

          {sidebarOpen && <span className="text-sm font-medium">Keluar</span>}
        </button>
      </div>
      <ConfirmDialog
        open={openDialog}
        title="Konfirmasi Keluar"
        description="Apakah yakin ingin keluar dari aplikasi?"
        confirmText="Keluar"
        cancelText="Batal"
        danger
        onConfirm={handleLogout}
        onCancel={() => setOpenDialog(false)}
      />
    </aside>
  );
}
