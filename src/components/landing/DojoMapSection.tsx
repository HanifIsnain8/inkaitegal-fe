import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin, ExternalLink, ArrowRight } from "lucide-react";
import { getDojoMap } from "@/services/dojoService"; // Sesuaikan nama fungsi service backend lu

// Custom Marker Icon Leaflet
const customIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

interface DojoMapItem {
  dojoId: string;
  dojoName: string;
  address?: string;
  mapUrl: string;
}

export default function DojoMapSection() {
  const navigate = useNavigate();
  const [dojos, setDojos] = useState<DojoMapItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Regex parser koordinat dari format Google Maps mapUrl
  const parseCoordinates = (url?: string): [number, number] | null => {
    if (!url) return null;
    const match = url.match(/q=(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (match) {
      return [parseFloat(match[1]), parseFloat(match[2])];
    }
    return null;
  };

  useEffect(() => {
    const fetchMapData = async () => {
      try {
        setLoading(true);
        const res = await getDojoMap(); // Memanggil endpoint GET /api/dojos/map
        setDojos(res.data);
      } catch (error) {
        console.error("Gagal mengambil data peta dojo:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMapData();
  }, []);

  // Ambil koordinat pertama sebagai default center, atau default ke Tegal
  const firstValidCoords = dojos
    .map((d) => parseCoordinates(d.mapUrl))
    .find((c) => c !== null);

  const defaultCenter: [number, number] = firstValidCoords || [
    -6.8694, 109.1402,
  ];

  if (loading) {
    return (
      <div className="w-full h-96 rounded-3xl bg-gray-200 animate-pulse flex items-center justify-center text-gray-500 font-medium">
        Memuat peta lokasi dojo...
      </div>
    );
  }

  return (
    <div className="w-full h-[450px] rounded-3xl overflow-hidden border border-gray-200 shadow-sm relative z-0">
      <MapContainer
        center={defaultCenter}
        zoom={12}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {dojos.map((dojo) => {
          const coords = parseCoordinates(dojo.mapUrl);
          if (!coords) return null;

          return (
            <Marker key={dojo.dojoId} position={coords} icon={customIcon}>
              <Popup>
                <div className="p-1 max-w-[200px]">
                  <h4 className="font-black text-sm text-gray-900 leading-snug">
                    {dojo.dojoName}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    <MapPin size={12} className="inline mr-1 text-blue-600" />
                    {dojo.address || "Alamat tidak tersedia"}
                  </p>

                  <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => navigate(`/dojo/${dojo.dojoId}`)}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                    >
                      Detail <ArrowRight size={12} />
                    </button>

                    <a
                      href={dojo.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gray-600"
                      title="Buka Google Maps"
                    >
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
