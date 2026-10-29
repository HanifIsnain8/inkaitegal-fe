import { useEffect, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Dojo, UpdateDojoPayload } from "@/types/dojo";
import { toast } from "sonner";

interface Props {
  open: boolean;
  dojo: Dojo | null;
  onClose: () => void;
  onSubmit: (data: UpdateDojoPayload) => Promise<void>;
}

const customIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const TEGAL_BOUNDS = {
  minLat: -7.25,
  maxLat: -6.8,
  minLng: 109.0,
  maxLng: 109.3,
};

const DAYS_OPTIONS = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
  "Minggu",
];

interface ScheduleItem {
  day: string;
  startTime: string;
  endTime: string;
}

export default function EditDojoModal({
  open,
  dojo,
  onClose,
  onSubmit,
}: Props) {
  const [dojoName, setDojoName] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [mapUrl, setMapUrl] = useState("");
  const [numberPhone, setNumberPhone] = useState("");
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(true);
  const [schedules, setSchedules] = useState<ScheduleItem[]>([
    { day: "Senin", startTime: "16:00", endTime: "18:00" },
  ]);

  const [selectedPos, setSelectedPos] = useState<L.LatLng | null>(null);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [loading, setLoading] = useState(false);

  // Helper untuk memparsing lat/lng dari mapUrl awal
  const parseCoordsFromUrl = (url?: string): L.LatLng | null => {
    if (!url) return null;
    const match = url.match(/q=(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (match) {
      return new L.LatLng(parseFloat(match[1]), parseFloat(match[2]));
    }
    return null;
  };

  const checkScheduleOverlap = (items: ScheduleItem[]): boolean => {
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        // Hanya periksa jika harinya sama
        if (items[i].day === items[j].day) {
          const startA = items[i].startTime;
          const endA = items[i].endTime;
          const startB = items[j].startTime;
          const endB = items[j].endTime;

          // Cek jika jam mulai >= jam selesai pada item yang sama
          if (startA >= endA || startB >= endB) {
            toast.error(`Jam mulai harus lebih awal dari jam selesai!`);
            return true;
          }

          // Cek bentrokan waktu (Overlap condition)
          if (startA < endB && startB < endA) {
            toast.error(
              `Jadwal bentrok pada hari ${items[i].day} (${startA}-${endA} & ${startB}-${endB})`,
            );
            return true;
          }
        }
      }
    }
    return false;
  };

  const checkDuplicateDays = (items: ScheduleItem[]): boolean => {
    const days = items.map((item) => item.day);
    const hasDuplicates = new Set(days).size !== days.length;

    if (hasDuplicates) {
      toast.error("Hari latihan tidak boleh sama!");
      return true;
    }
    return false;
  };

  useEffect(() => {
    if (dojo) {
      setDojoName(dojo.dojoName || "");
      setDescription(dojo.description || "");
      setAddress(dojo.address || "");
      setMapUrl(dojo.mapUrl || "");
      setNumberPhone(dojo.numberPhone || "");
      setIsRegistrationOpen(dojo.isRegistrationOpen ?? true);

      // Sinkronisasi posisi marker awal dari mapUrl
      const existingPos = parseCoordsFromUrl(dojo.mapUrl!);
      setSelectedPos(existingPos);

      if (Array.isArray(dojo.trainingInfo) && dojo.trainingInfo.length > 0) {
        const parsed = dojo.trainingInfo.map((item) => {
          const match = item.match(/^([^\(]+)\s*\((.*?)\)$/);
          if (match) {
            const day = match[1].trim();
            const times = match[2].split("-").map((t) => t.trim());
            return {
              day,
              startTime: times[0] || "16:00",
              endTime: times[1] || "18:00",
            };
          }
          return { day: item, startTime: "16:00", endTime: "18:00" };
        });
        setSchedules(parsed);
      } else {
        setSchedules([{ day: "Senin", startTime: "16:00", endTime: "18:00" }]);
      }
    }
  }, [dojo, open]);

  if (!open) return null;

  const handleMapClick = async (lat: number, lng: number) => {
    // 1. Cek Bounding Box Kasar
    if (
      lat < TEGAL_BOUNDS.minLat ||
      lat > TEGAL_BOUNDS.maxLat ||
      lng < TEGAL_BOUNDS.minLng ||
      lng > TEGAL_BOUNDS.maxLng
    ) {
      toast.error("Lokasi berada di luar area Kota/Kabupaten Tegal!");
      return;
    }

    setIsGeocoding(true);

    try {
      const res = await fetch(
        `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/reverseGeocode?location=${lng},${lat}&f=json`,
      );
      const data = await res.json();
      const addressData = data.address || {};

      const cityOrRegency =
        addressData.Subregion ||
        addressData.MetroArea ||
        addressData.City ||
        "";

      // 2. Cek Validasi Nama Wilayah
      if (!cityOrRegency.toLowerCase().includes("tegal")) {
        toast.error("Hanya boleh memilih lokasi di Kota atau Kabupaten Tegal!");
        return; // Menghentikan fungsi SEBELUM state posisi & mapUrl diubah
      }

      // 3. Update State HANYA jika lolos validasi Tegal
      setSelectedPos(new L.LatLng(lat, lng));
      setMapUrl(`https://www.google.com/maps?q=${lat},${lng}`);

      const fullAddress = [
        addressData.Address,
        addressData.Neighborhood,
        addressData.District ? `Kec. ${addressData.District}` : "",
        cityOrRegency,
      ]
        .filter(Boolean)
        .join(", ");

      setAddress(fullAddress);
    } catch (error) {
      console.error("Gagal Geocoding:", error);
    } finally {
      setIsGeocoding(false);
    }
  };

  function MapEventsHandler() {
    useMapEvents({
      click(e) {
        handleMapClick(e.latlng.lat, e.latlng.lng);
      },
    });
    return null;
  }

  const handleAddSchedule = () => {
    setSchedules((prev) => [
      ...prev,
      { day: "Senin", startTime: "16:00", endTime: "18:00" },
    ]);
  };

  const handleRemoveSchedule = (index: number) => {
    setSchedules((prev) => prev.filter((_, i) => i !== index));
  };

  const handleScheduleChange = (
    index: number,
    field: keyof ScheduleItem,
    value: string,
  ) => {
    setSchedules((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dojo) return;

    if (checkDuplicateDays(schedules)) {
      return;
    }

    if (checkScheduleOverlap(schedules)) {
      return;
    }

    const formattedTrainingInfo = schedules.map(
      (s) => `${s.day} (${s.startTime} - ${s.endTime})`,
    );

    const payload: UpdateDojoPayload = {};

    if (dojoName !== dojo.dojoName) payload.dojoName = dojoName;
    if (address !== dojo.address) payload.address = address;
    if (mapUrl !== dojo.mapUrl) payload.mapUrl = mapUrl;
    if (numberPhone !== dojo.numberPhone) payload.numberPhone = numberPhone;
    if (description !== dojo.description) payload.description = description;
    if (isRegistrationOpen !== dojo.isRegistrationOpen) {
      payload.isRegistrationOpen = isRegistrationOpen;
    }

    payload.trainingInfo = formattedTrainingInfo;

    try {
      setLoading(true);
      await onSubmit(payload);
      onClose();
    } catch (error) {
      console.error("Gagal memperbarui dojo:", error);
    } finally {
      setLoading(false);
    }
  };

  // Titik tengah peta default ke posisi terpasang, jika kosong baru ke pusat Tegal
  const mapCenter: [number, number] = selectedPos
    ? [selectedPos.lat, selectedPos.lng]
    : [-6.8694, 109.1402];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-gray-100 shadow-2xl p-6 my-8 max-h-[90vh] overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Edit Informasi Dojo
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Perbarui detail informasi, peta lokasi, jadwal latihan, dan status
            pendaftaran dojo Anda.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* INFORMASI UTAMA */}
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Nama Dojo"
              placeholder="Dojo Garuda"
              value={
                dojoName.startsWith("Dojo ") ? dojoName : `Dojo ${dojoName}`
              }
              onChange={(e) => {
                const val = e.target.value;
                if (val.startsWith("Dojo ")) {
                  setDojoName(val);
                } else if (val.length < 5) {
                  setDojoName("Dojo ");
                }
              }}
              required
            />
            <Input
              type="tel"
              label="Nomor HP"
              placeholder="08xxxxxxxxxx"
              value={numberPhone}
              onChange={(e) =>
                setNumberPhone(e.target.value.replace(/\D/g, "").slice(0, 13))
              }
              minLength={10}
              required
            />
          </div>

          {/* PETA & ALAMAT */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-gray-700">
                Pilih Lokasi di Peta
              </label>
              {isGeocoding && (
                <span className="text-xs text-blue-600 animate-pulse font-medium">
                  Mengambil Alamat...
                </span>
              )}
            </div>
            <div className="w-full h-56 rounded-xl overflow-hidden border border-gray-200 relative z-0">
              <MapContainer
                center={mapCenter}
                zoom={12}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapEventsHandler />
                {selectedPos && (
                  <Marker position={selectedPos} icon={customIcon} />
                )}
              </MapContainer>
            </div>

            <Input
              label="Alamat Lengkap (Otomatis dari Peta)"
              type="text"
              placeholder="Klik pada peta di atas untuk memilih lokasi..."
              value={address}
              readOnly
              className="bg-gray-100 cursor-not-allowed text-gray-600"
              leftIcon={<MapPin size={18} />}
              required
            />
          </div>

          {/* JADWAL LATIHAN DINAMIS */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-gray-700">
                Jadwal Latihan
              </label>
              <button
                type="button"
                onClick={handleAddSchedule}
                className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1 font-semibold"
              >
                <Plus size={14} /> Tambah Hari
              </button>
            </div>

            {schedules.map((schedule, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-200"
              >
                <select
                  value={schedule.day}
                  onChange={(e) =>
                    handleScheduleChange(index, "day", e.target.value)
                  }
                  className="h-10 px-3 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                >
                  {DAYS_OPTIONS.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>

                <input
                  type="time"
                  value={schedule.startTime}
                  onChange={(e) =>
                    handleScheduleChange(index, "startTime", e.target.value)
                  }
                  className="h-10 px-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                  required
                />

                <span className="text-xs text-gray-400">s/d</span>

                <input
                  type="time"
                  value={schedule.endTime}
                  min={schedule.startTime}
                  onChange={(e) =>
                    handleScheduleChange(index, "endTime", e.target.value)
                  }
                  className="h-10 px-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                  required
                />

                {schedules.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSchedule(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg ml-auto transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* DESKRIPSI */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">
              Deskripsi Dojo
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              maxLength={250}
              placeholder="Deskripsi dojo..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white resize-none"
            />
          </div>

          {/* STATUS PENDAFTARAN */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div>
              <label className="text-sm font-semibold text-gray-900 block">
                Pendaftaran Anggota
              </label>
              <p className="text-xs text-gray-500">
                {isRegistrationOpen
                  ? "Pendaftaran sedang DIBUKA."
                  : "Pendaftaran sedang DITUTUP."}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsRegistrationOpen(!isRegistrationOpen)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                isRegistrationOpen ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isRegistrationOpen ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* TOMBOL AKSI */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Batal
            </Button>
            <Button type="submit" isLoading={loading}>
              Simpan Perubahan
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
