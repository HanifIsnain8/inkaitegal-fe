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
  Trophy,
  ChevronDown,
} from "lucide-react";

import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface MenuItem {
  name: string;
  path?: string;
  icon: any;
  children?: {
    name: string;
    path: string;
    icon?: any;
  }[];
}

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = user?.role;
  const dojoStatus = user?.dojo?.dojoStatus;
  const userStatus = user?.karateka?.status;
  const isDojoInactive = role === "ADMIN_DOJO" && dojoStatus !== "ACTIVE";
  const isUserInactive =
    (role === "MEMBER" || role === "COACH") && userStatus !== "ACTIVE";
  const isInactive = isDojoInactive || isUserInactive;
  const [openDialog, setOpenDialog] = useState(false);

  const adminPusatMenus: MenuItem[] = [
    {
      name: "Dashboard",
      path: "/pusat/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Kelola Dojo",
      icon: Building2,
      children: [
        {
          name: "Data Dojo",
          path: "/pusat/dojo",
        },
        {
          name: "Pendaftaran",
          path: "/pusat/pendaftaran",
        },
      ],
    },
    {
      name: "Data karateka",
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
      name: "Profile",
      path: "/pusat/profile",
      icon: User2,
    },
  ];

  // Menu Admin Dojo dengan pengelompokan
  const adminDojoMenus: MenuItem[] = [
    {
      name: "Dashboard",
      path: "/dojo/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Kelola Karateka",
      icon: Users,
      children: [
        {
          name: "Data karateka",
          path: "/dojo/anggota",
        },
        {
          name: "Pendaftaran",
          path: "/dojo/pendaftaran",
        },
        {
          name: "Kompetisi",
          path: "/dojo/kompetisi",
        },
      ],
    },
    {
      name: "Latihan & Absensi",
      icon: CalendarDays,
      children: [
        {
          name: "Jadwal Latihan",
          path: "/dojo/latihan",
        },
        {
          name: "Rekap Absensi",
          path: "/dojo/rekap",
        },
        {
          name: "Rekap AI",
          path: "/dojo/rekapai",
        },
      ],
    },
    {
      name: "Ujian Sabuk",
      icon: ClipboardList,
      children: [
        {
          name: "Ujian KYU",
          path: "/dojo/ujian",
        },
        {
          name: "Ujian DAN",
          path: "/dojo/ujiandan",
        },
      ],
    },
    {
      name: "Kelola Berita",
      path: "/dojo/berita",
      icon: Newspaper,
    },
    {
      name: "Profile",
      path: "/dojo/profile",
      icon: User2,
    },
  ];

  const coachMenus: MenuItem[] = [
    {
      name: "Dashboard",
      path: "/pelatih/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Jadwal Latihan",
      path: "/pelatih/latihan",
      icon: CalendarDays,
    },
    {
      name: "Kompetisi",
      path: "/pelatih/kompetisi",
      icon: Trophy,
    },
    {
      name: "Ujian Sabuk",
      icon: ClipboardList,
      children: [
        {
          name: "Ujian KYU",
          path: "/pelatih/ujiankyu",
        },
        {
          name: "Ujian DAN",
          path: "/pelatih/ujiandan",
        },
        {
          name: "Penguji",
          path: "/pelatih/penguji",
        },
      ],
    },
    {
      name: "Profile",
      path: "/pelatih/profile",
      icon: User2,
    },
  ];

  const memberMenus: MenuItem[] = [
    {
      name: "Dashboard",
      path: "/anggota/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Jadwal Latihan",
      path: "/anggota/latihan",
      icon: CalendarDays,
    },
    {
      name: "Kompetisi",
      path: "/anggota/kompetisi",
      icon: Trophy,
    },
    {
      name: "Ujian Sabuk",
      icon: ClipboardList,
      children: [
        {
          name: "Ujian KYU",
          path: "/anggota/ujiankyu",
        },
        {
          name: "Ujian DAN",
          path: "/anggota/ujiandan",
        },
      ],
    },
    {
      name: "Profile",
      path: "/anggota/profile",
      icon: User2,
    },
  ];

  // Helper untuk mengambil Dashboard berdasarkan role
  const getDashboardPath = () => {
    switch (role) {
      case "ADMIN_DOJO":
        return "/dojo/dashboard";
      case "COACH":
        return "/pelatih/dashboard";
      case "MEMBER":
        return "/anggota/dashboard";
      default:
        return "/pusat/dashboard";
    }
  };

  // Filter menu: Jika tidak aktif, tampilkan hanya Dashboard
  const menus: MenuItem[] = isInactive
    ? [
        {
          name: "Dashboard",
          path: getDashboardPath(),
          icon: LayoutDashboard,
        },
      ]
    : role === "ADMIN_PENGCAB"
      ? adminPusatMenus
      : role === "ADMIN_DOJO"
        ? adminDojoMenus
        : role === "COACH"
          ? coachMenus
          : role === "MEMBER"
            ? memberMenus
            : [];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside
      className={`
        fixed lg:static top-0 left-0 z-50
        h-screen bg-slate-900 text-white
        transition-all duration-300
        flex flex-col
        ${
          sidebarOpen
            ? "translate-x-0 w-72"
            : "w-72 -translate-x-full lg:translate-x-0 lg:w-20"
        }
      `}
    >
      {/* Header */}
      <div className="h-16 border-b border-slate-800 flex items-center justify-between px-5 shrink-0">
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

      {/* Menu List */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {menus.map((menu, index) => (
          <SidebarMenuItem
            key={menu.path || menu.name + index}
            item={menu}
            sidebarOpen={sidebarOpen}
          />
        ))}
      </nav>

      {/* Footer / Logout Button */}
      <div className="p-4 border-t border-slate-800 shrink-0">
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
          <LogOut className="w-5 h-5 shrink-0" />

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

// Sub-komponen untuk menangani Dropdown Parent & Child
function SidebarMenuItem({
  item,
  sidebarOpen,
}: {
  item: MenuItem;
  sidebarOpen: boolean;
}) {
  const location = useLocation();
  const Icon = item.icon;

  const isChildActive = item.children?.some(
    (child) =>
      location.pathname === child.path ||
      location.pathname.startsWith(`${child.path}/`),
  );

  const [isOpen, setIsOpen] = useState(isChildActive || false);

  // Otomatis buka dropdown jika child route sedang aktif
  useEffect(() => {
    if (isChildActive) {
      setIsOpen(true);
    }
  }, [location.pathname, isChildActive]);

  // Jika item biasa (Tanpa Group/Children)
  if (!item.children) {
    const isSingleActive =
      location.pathname === item.path ||
      (item.path !== "/" && location.pathname.startsWith(`${item.path}/`));

    return (
      <NavLink
        to={item.path!}
        className={() =>
          `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            isSingleActive
              ? "bg-blue-500/15 text-blue-400 border border-blue-500/20"
              : "text-slate-300 hover:bg-slate-800 hover:text-white"
          }`
        }
      >
        <Icon size={20} className="shrink-0" />
        {sidebarOpen && (
          <span className="text-sm font-medium">{item.name}</span>
        )}
      </NavLink>
    );
  }

  // Jika item memiliki Sub-menu / Children
  return (
    <div className="space-y-1">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
          isChildActive
            ? "text-blue-400 bg-slate-800/50"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`}
      >
        <div className="flex items-center gap-3">
          <Icon size={20} className="shrink-0" />
          {sidebarOpen && (
            <span className="text-sm font-medium">{item.name}</span>
          )}
        </div>

        {sidebarOpen && (
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        )}
      </button>

      {/* Sub Menu Children Items */}
      {isOpen && sidebarOpen && (
        <div className="pl-9 pr-2 space-y-1">
          {item.children.map((child) => {
            const isSubActive =
              location.pathname === child.path ||
              location.pathname.startsWith(`${child.path}/`);

            return (
              <NavLink
                key={child.path}
                to={child.path}
                className={() =>
                  `block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isSubActive
                      ? "bg-blue-600 text-white font-semibold"
                      : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  }`
                }
              >
                {child.name}
              </NavLink>
            );
          })}
        </div>
      )}
    </div>
  );
}
