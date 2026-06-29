import { Target, Eye, ShieldCheck, Users, Trophy } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="tentang" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[2px] bg-blue-600"></div>

              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Tentang Organisasi
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-gray-950 tracking-tight mb-6">
              INKAI Kota Tegal
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              Institut Karate-Do Indonesia (INKAI) cabang Kota Tegal merupakan
              organisasi bela diri yang berkomitmen membentuk generasi yang
              disiplin, berkarakter, dan berprestasi melalui pendidikan karate.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              Kami tidak hanya melatih kemampuan teknik bela diri, tetapi juga
              menanamkan nilai integritas, sportivitas, rasa hormat, dan
              tanggung jawab dalam kehidupan sehari-hari.
            </p>

            {/* Highlight Cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <ShieldCheck size={24} className="text-blue-600 mb-3" />
                <h3 className="font-bold text-gray-950 mb-1">Disiplin</h3>
                <p className="text-xs text-gray-500">
                  Membentuk karakter yang kuat.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <Users size={24} className="text-blue-600 mb-3" />
                <h3 className="font-bold text-gray-950 mb-1">Persaudaraan</h3>
                <p className="text-xs text-gray-500">
                  Menjalin kekeluargaan antar karateka.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <Trophy size={24} className="text-blue-600 mb-3" />
                <h3 className="font-bold text-gray-950 mb-1">Prestasi</h3>
                <p className="text-xs text-gray-500">
                  Mendorong pencapaian terbaik.
                </p>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-6">
            {/* Visi */}
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Eye size={24} className="text-blue-600" />
                </div>

                <h3 className="text-2xl font-black text-gray-950">Visi</h3>
              </div>

              <p className="text-gray-600 leading-relaxed">
                Menjadi organisasi karate terdepan yang menghasilkan insan
                berkarakter unggul dan berprestasi di tingkat nasional maupun
                internasional.
              </p>
            </div>

            {/* Misi */}
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Target size={24} className="text-blue-600" />
                </div>

                <h3 className="text-2xl font-black text-gray-950">Misi</h3>
              </div>

              <ul className="space-y-3 text-gray-600">
                <li>✓ Menyelenggarakan pembinaan karate yang sistematis.</li>

                <li>✓ Menanamkan nilai kedisiplinan dan sportivitas.</li>

                <li>✓ Membangun kekeluargaan antar anggota dojo.</li>

                <li>✓ Mengembangkan prestasi karateka secara berkelanjutan.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
