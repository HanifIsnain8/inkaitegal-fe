import { Target, Eye, ShieldCheck, Mountain, HeartHandshake } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="tentang" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Left */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="h-[2px] w-10 bg-blue-600" />
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Tentang Organisasi
              </span>
            </div>

            <h2 className="mb-6 text-4xl font-black tracking-tight text-gray-950 md:text-5xl">
              INKAI Kota Tegal
            </h2>

            <div className="space-y-5 text-gray-600 leading-relaxed">
              <p>
                Institut Karate-Do Indonesia (INKAI) Cabang Kota Tegal merupakan
                organisasi bela diri yang berkomitmen membentuk generasi yang
                disiplin, berkarakter, dan berprestasi melalui pendidikan
                karate.
              </p>

              <p>
                Kami tidak hanya melatih kemampuan teknik bela diri, tetapi juga
                menanamkan nilai integritas, sportivitas, rasa hormat, serta
                tanggung jawab dalam kehidupan sehari-hari.
              </p>
            </div>

            {/* Value Cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <ShieldCheck className="mb-3 text-blue-600" size={24} />

                <h3 className="mb-2 font-bold text-gray-900">Integritas</h3>

                <p className="text-sm text-gray-500">
                  Menjunjung tinggi kejujuran, disiplin, dan tanggung jawab.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <Mountain  className="mb-3 text-blue-600" size={24} />

                <h3 className="mb-2 font-bold text-gray-900">Tangguh</h3>

                <p className="text-sm text-gray-500">
                  Membentuk pribadi yang kuat, pantang menyerah, dan
                  berkarakter.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <HeartHandshake  className="mb-3 text-blue-600" size={24} />

                <h3 className="mb-2 font-bold text-gray-900">Rendah Hati</h3>

                <p className="text-sm text-gray-500">
                  Mengutamakan sikap hormat, santun, dan menjunjung sportivitas.
                </p>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="grid gap-6">
            {/* Visi */}
            <div className="h-full rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                  <Eye className="text-blue-600" size={24} />
                </div>

                <h3 className="text-2xl font-black text-gray-950">Visi</h3>
              </div>

              <p className="leading-relaxed text-gray-600">
                Perguruan INKAI mengharumkan negeri melalui karateka INKAI
                sejati yang memiliki integritas tinggi, tangguh, rendah hati,
                dan berprestasi menuju karate berkelas dunia
                <span className="font-semibold">
                  {" "}
                  "INKAI Goes To World Class".
                </span>
              </p>
            </div>

            {/* Misi */}
            <div className="h-full rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                  <Target className="text-blue-600" size={24} />
                </div>

                <h3 className="text-2xl font-black text-gray-950">Misi</h3>
              </div>

              <p className="leading-relaxed text-gray-600">
                Berperan aktif dalam membentuk dan membangun karakter karateka
                sebagai generasi yang berkepribadian luhur, cinta tanah air,
                menjalankan sumpah karate, serta memiliki semangat Bushido.
                Seluruh proses didukung dengan manajemen yang efektif, efisien,
                dan modern guna menghasilkan prestasi gemilang di tingkat
                nasional maupun internasional.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
