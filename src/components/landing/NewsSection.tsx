import { ArrowRight } from "lucide-react";
import NewsCard from "../news/NewsCard";

export default function NewsSection() {
  const articles = [
    {
      id: 1,
      title: "Kejuaraan Karate Nasional 2026: INKAI Tegal Borong 5 Emas",
      description:
        "Para atlet INKAI Kota Tegal berhasil tampil gemilang dan membawa pulang total 12 medali dalam ajang Kejurnas tahun ini.",
      date: "18 Mei 2026",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
      author: "Inkai kota tegal",
    },
    {
      id: 2,
      title: "Ujian Kenaikan Tingkat (UKT) Sabuk Semester Ganjil",
      description:
        "Pelaksanaan UKT yang diikuti oleh ratusan karateka dari berbagai dojo se-Kota Tegal berjalan dengan khidmat dan tertib.",
      date: "10 Mei 2026",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
      author: "Inkai kota tegal",
    },
    {
      id: 3,
      title: "Latihan Bersama & Penyamaan Teknik Sabuk Hitam",
      description:
        "Guna menjaga kualitas teknik, jajaran pelatih dan penyandang sabuk hitam INKAI Tegal menggelar gashuku mini.",
      date: "02 Mei 2026",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
      author: "Inkai kota tegal",
    },
  ];

  return (
    <section className="py-24 bg-gray-50" id="berita">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 pb-4 border-b border-gray-200">
          <div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-4">
              Berita
            </h2>
            <div className="w-16 h-1 bg-red-600 rounded-full"></div>
          </div>

          <a
            href="/berita"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-red-600 transition-colors uppercase tracking-wider group shrink-0"
          >
            Lihat Semua Berita
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((item) => (
            <NewsCard
              key={item.id}
              id={item.id}
              title={item.title}
              description={item.description}
              date={item.date}
              image={item.image}
              author={item.author}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
