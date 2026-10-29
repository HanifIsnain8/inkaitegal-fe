import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Menu, X, PlusCircle, LogIn } from "lucide-react";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const navItems = [
    { label: "Home", href: "/#home", id: "home" },
    { label: "Tentang", href: "/#tentang", id: "tentang" },
    { label: "Dojo", href: "/#dojo", id: "dojo" },
    { label: "Berita", href: "/#berita", id: "berita" },
  ];

  // Detect active section
  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname.startsWith("/berita")) {
        setActiveSection("berita");
        return;
      }

      if (location.pathname.startsWith("/dojo")) {
        setActiveSection("dojo");
        return;
      }

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 120;

      sections.forEach((section) => {
        if (!section) return;

        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigation handler
  const handleNavigation = (id: string, href: string) => {
    const section = document.getElementById(id);

    if (location.pathname !== "/") {
      window.location.href = href;
      return;
    }

    section?.scrollIntoView({
      behavior: "smooth",
    });

    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        !isHomePage || scrolled
          ? "bg-slate-900/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 relative flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 z-10">
          <img
            src={logo}
            alt="INKAI Tegal"
            className="h-8 w-8 object-contain"
          />

          <span className="text-xl font-black tracking-wider text-white">
            INKAI TEGAL
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium absolute left-1/2 -translate-x-1/2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.label}
                onClick={() => handleNavigation(item.id, item.href)}
                className={`relative transition-colors duration-200 font-bold ${
                  isActive
                    ? "text-white"
                    : scrolled
                      ? "text-gray-300 hover:text-white"
                      : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}

                {/* Active Line */}
                <span
                  className={`absolute left-0 -bottom-2 h-[2px] bg-white rounded-full transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                ></span>
              </button>
            );
          })}
        </nav>

        {/* Action Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-3 z-10">
          <Link
            to="/login"
            className="text-xs font-semibold text-white/90 hover:text-white px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5"
          >
            <LogIn size={15} />
            Login
          </Link>

          <Link
            to="/dojo/register"
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all shadow-md hover:shadow-blue-500/20 flex items-center gap-1.5"
          >
            Daftar Dojo
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden ml-auto p-2 text-white/80 hover:text-white"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-16 left-0 w-full bg-slate-900 border-b border-slate-800 shadow-xl transition-all duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="px-6 py-5 flex flex-col gap-4 text-base font-medium">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.label}
                onClick={() => handleNavigation(item.id, item.href)}
                className={`transition-colors py-1 text-left ${
                  isActive
                    ? "text-blue-400 font-bold"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <hr className="border-slate-800 my-1" />

          {/* Action Buttons (Mobile) */}
          <div className="flex flex-col gap-2 pt-1">
            <Link
              to="/dojo/register"
              onClick={() => setIsOpen(false)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-xl text-center transition-colors flex items-center justify-center gap-2"
            >
              <PlusCircle size={18} />
              Daftar Dojo Baru
            </Link>

            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="w-full bg-slate-800 hover:bg-slate-700 text-gray-200 text-sm font-medium py-2.5 rounded-xl text-center transition-colors flex items-center justify-center gap-2"
            >
              <LogIn size={18} />
              Masuk Akun
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
