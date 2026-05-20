import { useParams, Link } from "react-router-dom";

export default function NewsDetailPage() {
  const { id } = useParams();

  // Dummy Data
  const article = {
    id,
    title: "Kejuaraan Karate Nasional 2026: INKAI Tegal Borong 5 Emas",
    image:
      "https://images.unsplash.com/photo-1555597673-b21d5c935865",
    author: "Admin INKAI",
    date: "18 Mei 2026",
    content: `
      INKAI Kota Tegal kembali menorehkan prestasi membanggakan dalam ajang
      Kejuaraan Karate Nasional 2026.

      Para atlet berhasil membawa pulang total 12 medali, terdiri dari
      5 medali emas, 4 perak, dan 3 perunggu dari berbagai kategori.

      Ketua INKAI Kota Tegal menyampaikan rasa bangga atas kerja keras
      para atlet dan pelatih selama proses persiapan kejuaraan berlangsung.

      Selain menjadi ajang kompetisi, kegiatan ini juga menjadi sarana
      mempererat persaudaraan antar dojo dari berbagai daerah di Indonesia.
    `,
  };

  return (
    <section className="py-24 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700 mb-8"
        >
          ← Kembali
        </Link>

        {/* Thumbnail */}
        <div className="overflow-hidden rounded-3xl mb-10 shadow-lg">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-[400px] object-cover"
          />
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
          <span>{article.date}</span>
          <span>•</span>
          <span>{article.author}</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-8">
          {article.title}
        </h1>

        {/* Content */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
          {article.content}
        </div>
      </div>
    </section>
  );
}