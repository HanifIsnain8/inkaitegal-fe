import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  ArrowLeft,
  Phone,
  MessageCircle,
  Users,
  ExternalLink,
  UserCheck,
  UserX,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import NewsCard from "@/components/news/NewsCard";
import Pagination from "@/components/ui/Pagination";
import { getDojoById } from "@/services/dojoService";
import type { Dojo } from "@/types/dojo";
import type { News } from "@/types/news";
import { getAllNews } from "@/services/newsService";
import type { PaginationData } from "@/types/pagination";

// Custom Icon Leaflet Marker
const customIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function DojoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [dojo, setDojo] = useState<Dojo | null>(null);
  const [dojoNews, setDojoNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  // Parsing Lat & Lng dari mapUrl jika tersedia
  const getCoordinatesFromUrl = (url?: string): [number, number] | null => {
    if (!url) return null;
    const match = url.match(/q=(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (match) {
      return [parseFloat(match[1]), parseFloat(match[2])];
    }
    return null;
  };

  const whatsappNumber = dojo?.numberPhone
    ? dojo.numberPhone.replace(/^0/, "62").replace(/[^0-9]/g, "")
    : "";

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const dojoResponse = await getDojoById(id!);
        const newsResponse = await getAllNews(
          page,
          2,
          undefined,
          undefined,
          id,
        );

        setDojo(dojoResponse);
        setDojoNews(newsResponse.data.items);
        setPagination(newsResponse.data.pagination);
      } catch (error) {
        console.error("Gagal mengambil data dojo:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id, page]);

  const handleBack = () => {
    if (location.key !== "default") {
      navigate(-1);
    } else {
      navigate("/dojo");
    }
  };

  if (loading) {
    return (
      <section className="min-h-screen py-24 bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 font-medium animate-pulse">
          Memuat informasi dojo...
        </p>
      </section>
    );
  }

  if (!dojo) {
    return (
      <section className="min-h-screen py-24 bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Dojo tidak ditemukan.</p>
      </section>
    );
  }

  const mapCoordinates = getCoordinatesFromUrl(dojo.mapUrl ?? undefined) || [
    -6.8694, 109.1402,
  ]; // Default Tegal

  return (
    <section className="min-h-screen py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <button
          onClick={handleBack}
          type="button"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors mb-6 group cursor-pointer"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform duration-200"
          />
          Kembali
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          {/* HEADER & DETAIL SECTION */}
          <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 px-8 py-10 sm:px-10">
            {/* Decorative Light Effects */}
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              {/* Left Column: Info Dojo */}
              <div className="flex-1">
                {/* Badges Status */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* Status Aktif Dojo */}
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold backdrop-blur-md border ${
                      dojo.dojoStatus === "ACTIVE"
                        ? "bg-green-500/20 text-green-100 border-green-300/30"
                        : "bg-red-500/20 text-red-100 border-red-300/30"
                    }`}
                  >
                    <span
                      className={`mr-2 h-2 w-2 rounded-full ${
                        dojo.dojoStatus === "ACTIVE"
                          ? "bg-green-300"
                          : "bg-red-300"
                      }`}
                    />
                    {dojo.dojoStatus === "ACTIVE"
                      ? "Dojo Aktif"
                      : "Dojo Tidak Aktif"}
                  </span>

                  {/* Status Pendaftaran */}
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold backdrop-blur-md border ${
                      dojo.isRegistrationOpen
                        ? "bg-cyan-500/20 text-cyan-100 border-cyan-300/30"
                        : "bg-yellow-500/20 text-yellow-100 border-yellow-300/30"
                    }`}
                  >
                    {dojo.isRegistrationOpen ? (
                      <>
                        <UserCheck size={12} /> Pendaftaran Dibuka
                      </>
                    ) : (
                      <>
                        <UserX size={12} /> Pendaftaran Ditutup
                      </>
                    )}
                  </span>
                </div>

                {/* Title */}
                <h1 className="mt-4 text-4xl lg:text-5xl font-black text-white leading-tight">
                  {dojo.dojoName}
                </h1>

                {/* Description */}
                {dojo.description && (
                  <p className="mt-4 max-w-3xl text-blue-50 leading-7">
                    {dojo.description}
                  </p>
                )}

                {/* Location */}
                <div className="mt-6 flex items-center gap-2 text-blue-100">
                  <MapPin size={18} className="shrink-0" />
                  <span>{dojo.address || "-"}</span>
                </div>
              </div>

              {/* Right Column: Card Overview & Action */}
              <div className="lg:min-w-[260px] rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6">
                {/* Total Karateka */}
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <Users className="text-white" size={22} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-blue-100 font-bold">
                      Total Karateka
                    </p>
                    <h2 className="text-4xl font-black text-white">
                      {dojo.totalMembers ?? 0}
                    </h2>
                  </div>
                </div>

                <div className="mt-6 h-px bg-white/10" />

                {/* Detail Informasi */}
                <div className="mt-6 space-y-4">
                  {/* Jadwal Latihan */}
                  <div className="flex items-start gap-3">
                    <CalendarDays
                      size={18}
                      className="text-cyan-200 mt-0.5 shrink-0"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-blue-100 font-bold">
                        Jadwal Latihan
                      </p>
                      <div className="text-sm text-white mt-1 space-y-1">
                        {Array.isArray(dojo.trainingInfo) &&
                        dojo.trainingInfo.length > 0 ? (
                          dojo.trainingInfo.map((info, idx) => (
                            <div key={idx} className="leading-snug">
                              • {info}
                            </div>
                          ))
                        ) : typeof dojo.trainingInfo === "string" &&
                          dojo.trainingInfo ? (
                          <p>{dojo.trainingInfo}</p>
                        ) : (
                          <p>-</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Kontak */}
                  <div className="flex items-start gap-3">
                    <Phone
                      size={18}
                      className="text-cyan-200 mt-0.5 shrink-0"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-blue-100 font-bold">
                        Kontak
                      </p>
                      <p className="text-sm text-white mt-1">
                        {dojo.numberPhone || "-"}
                      </p>
                    </div>
                  </div>

                  {/* Button WhatsApp */}
                  {dojo.numberPhone && (
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        `Halo, saya ingin bertanya mengenai ${dojo.dojoName}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 text-white hover:bg-green-500 px-4 py-3 text-sm font-bold transition shadow-md"
                    >
                      <MessageCircle size={18} />
                      Hubungi via WhatsApp
                    </a>
                  )}
                </div>

                {/* Button Pendaftaran */}
                {dojo.isRegistrationOpen && (
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/dojo/${dojo.dojoId}/register`, {
                        state: { dojoName: dojo.dojoName },
                      })
                    }
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 hover:bg-blue-400 text-white font-bold px-4 py-3 text-sm transition shadow-md cursor-pointer"
                  >
                    <UserCheck size={18} />
                    Daftar Sekarang
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* MAPS SECTION */}
          <div className="p-8 sm:p-10 border-b border-gray-100 bg-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
                  Lokasi
                </span>
                <h2 className="text-2xl font-black text-gray-950 mt-1">
                  Peta Lokasi Dojo
                </h2>
              </div>

              {dojo.mapUrl && (
                <a
                  href={dojo.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Buka di Google Maps
                  <ExternalLink size={14} />
                </a>
              )}
            </div>

            <div className="w-full h-72 rounded-2xl overflow-hidden border border-gray-200 relative z-0">
              <MapContainer
                center={mapCoordinates}
                zoom={14}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={mapCoordinates} icon={customIcon}>
                  <Popup>
                    <div className="text-xs">
                      <strong className="block text-sm">{dojo.dojoName}</strong>
                      <p className="text-gray-600 mt-1">{dojo.address}</p>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>

          {/* NEWS SECTION */}
          <div className="p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
                  Berita
                </span>
                <h2 className="mt-2 text-3xl font-black text-gray-950">
                  Berita Terbaru Dojo
                </h2>
                <p className="mt-2 text-gray-500 max-w-xl">
                  Ikuti informasi, kegiatan, dan pengumuman terbaru dari{" "}
                  <span className="font-semibold text-gray-700">
                    {dojo.dojoName}
                  </span>
                  .
                </p>
              </div>

              {pagination && pagination.totalItems > 0 && (
                <div className="text-sm text-gray-500">
                  Total Berita{" "}
                  <span className="font-bold text-gray-900">
                    {pagination.totalItems}
                  </span>
                </div>
              )}
            </div>

            <div className="h-px bg-gray-100 mb-8" />

            {/* List Berita */}
            {dojoNews.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 bg-gray-50 py-16">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
                  <CalendarDays className="text-blue-600" size={28} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  Belum Ada Berita
                </h3>
                <p className="mt-2 text-center text-gray-500 max-w-sm">
                  Saat ini dojo belum membagikan informasi ataupun kegiatan
                  terbaru.
                </p>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 gap-6">
                  {dojoNews.map((news) => (
                    <NewsCard
                      key={news.newsId}
                      newsId={news.newsId}
                      title={news.title}
                      description={news.content}
                      date={new Date(news.createdAt).toLocaleDateString(
                        "id-ID",
                        {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        },
                      )}
                      image={news.imageUrl}
                      author={news.dojo?.dojoName || ""}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {pagination && (
                  <div className="mt-10 pt-8 border-t border-gray-100">
                    <Pagination
                      currentPage={pagination.page}
                      totalPages={pagination.totalPages}
                      onPageChange={setPage}
                      totalItems={pagination.totalItems}
                      itemsPerPage={pagination.limit}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
