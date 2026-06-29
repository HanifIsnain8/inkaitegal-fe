import { Menu } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface NavbarProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Navbar({ sidebarOpen, setSidebarOpen }: NavbarProps) {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm">
      {/* LEFT */}
      <div className="flex items-center gap-3">
        {/* HAMBURGER */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="w-10 h-10 rounded-lg hover:bg-slate-100 flex items-center justify-center"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
          {user?.name ? user.name.charAt(0) : "U"}
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
          <p className="text-xs text-slate-500 capitalize">{user?.username}</p>
        </div>
      </div>
    </header>
  );
}
