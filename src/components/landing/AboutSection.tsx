export default function AboutSection() {
  return (
    <section id="tentang" className="py-24 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          
          {/* Left Content */}
          <div>
            <h2 className="text-4xl font-black text-gray-950 tracking-tight mb-8">
              Tentang INKAI Kota Tegal
            </h2>

            <div className="space-y-6 text-gray-600 leading-relaxed text-[15px]">
              <p>
                Institut Karate-Do Indonesia (INKAI) cabang Kota Tegal adalah
                organisasi bela diri yang berdedikasi untuk mengembangkan
                potensi generasi muda melalui disiplin karate tradisional dan
                modern.
              </p>

              <p>
                Kami berkomitmen untuk tidak hanya mencetak atlet berprestasi,
                tetapi juga individu yang memiliki karakter kuat, integritas,
                dan semangat pantang menyerah.
              </p>

              <p>
                Dengan pelatih bersertifikat nasional dan fasilitas latihan
                yang memadai, INKAI Tegal terus menjadi wadah pembinaan
                karateka yang positif bagi masyarakat.
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative">
            {/* Accent */}
            <div className="absolute top-0 left-0 w-1 h-full bg-red-600"></div>

            <div className="p-8">
              {/* Visi & Misi */}
              <div className="mb-8">
                <h3 className="text-2xl font-black text-gray-950 mb-4">
                  Visi & Misi
                </h3>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-wider text-red-600 mb-2">
                      Visi
                    </h4>

                    <p className="text-gray-600 leading-relaxed text-sm">
                      Menjadi organisasi karate terdepan yang menghasilkan
                      insan berkarakter unggul dan berprestasi di tingkat
                      nasional maupun internasional.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-black uppercase tracking-wider text-red-600 mb-2">
                      Misi
                    </h4>

                    <ul className="space-y-2 text-gray-600 text-sm leading-relaxed">
                      <li>
                        • Menyelenggarakan pembinaan karate yang sistematis.
                      </li>

                      <li>
                        • Menanamkan nilai-nilai kedisiplinan dan sportivitas.
                      </li>

                      <li>
                        • Membangun kekeluargaan antar anggota dojo.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}