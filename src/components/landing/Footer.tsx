import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-black mb-4">INKAI Kota Tegal</h2>

            <p className="text-gray-400 leading-relaxed text-sm">
              Institut Karate-Do Indonesia cabang Kota Tegal yang berkomitmen
              membentuk karateka yang disiplin, berkarakter, dan berprestasi.
            </p>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-bold mb-4">Kontak</h3>

            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Gor Wisanggeni Tegal, Jl. Wisanggeni</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>0283-351275</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>inkaitegal.info@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="font-bold mb-4">Navigasi</h3>

            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <a href="#home" className="hover:text-white transition">
                Beranda
              </a>

              <a href="#tentang" className="hover:text-white transition">
                Tentang
              </a>

              <a href="#dojo" className="hover:text-white transition">
                Dojo
              </a>

              <a href="#berita" className="hover:text-white transition">
                Berita
              </a>

              <a href="/login" className="hover:text-white transition">
                Login
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} INKAI Kota Tegal. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
}
