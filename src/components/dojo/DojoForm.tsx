import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Phone,
  Building2,
  Mail,
  MapPin,
  Plus,
  Trash2,
  KeyRound,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { createDojo, updateDojo } from "@/services/dojoService";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { toast } from "sonner";
import type { CreateDojoPayload, UpdateDojoPayload } from "@/types/dojo";
import { sendOtpEmail } from "@/services/authService";
import { useAuth } from "@/context/AuthContext";

// Custom Marker Leaflet
const customIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Bounding Box Wilayah Kota & Kabupaten Tegal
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

// Tambahkan Interface Props untuk membedakan mode Form
interface DojoFormProps {
  type?: "create" | "edit";
  initialData?: any; // Untuk memuat data dojo yang akan di-edit
}

export default function DojoForm({
  type = "create",
  initialData,
}: DojoFormProps) {
  const navigate = useNavigate();
  const { updateDojoStatus } = useAuth();
  const isEditMode = type === "edit";

  const [dojoName, setDojoName] = useState(
    initialData?.dojoName?.replace("Dojo ", "") || "",
  );
  const [description, setDescription] = useState(
    initialData?.description || "",
  );
  const [address, setAddress] = useState(initialData?.address || "");
  const [mapUrl, setMapUrl] = useState(initialData?.mapUrl || "");
  const [email, setEmail] = useState(initialData?.email || "");
  const [numberPhone, setNumberPhone] = useState(
    initialData?.numberPhone || "",
  );
  const [otp, setOtp] = useState("");
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(
    initialData?.isRegistrationOpen ?? true,
  );
  const [loading, setLoading] = useState(false);

  // State OTP Handling
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // State Jadwal Latihan Dinamis
  const [schedules, setSchedules] = useState<ScheduleItem[]>([
    { day: "Senin", startTime: "16:00", endTime: "18:00" },
  ]);

  // State Posisi Marker Peta
  const [selectedPos, setSelectedPos] = useState<L.LatLng | null>(null);
  const [isGeocoding, setIsGeocoding] = useState(false);

  useEffect(() => {
    if (initialData?.mapUrl) {
      const coords = parseCoordsFromUrl(initialData.mapUrl);
      if (coords) setSelectedPos(coords);
    }
  }, [initialData]);

  // Handler Kirim OTP
  const handleSendOtp = async () => {
    if (!email) {
      toast.error("Silakan isi alamat email terlebih dahulu");
      return;
    }

    try {
      setIsSendingOtp(true);
      await sendOtpEmail(email);

      toast.success(`Kode OTP berhasil dikirim ke ${email}`);
      setOtpSent(true);
      setCountdown(60);

      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error: any) {
      console.error("Gagal mengirim OTP:", error);
      toast.error(
        error.response?.data?.message ||
          "Gagal mengirim kode OTP, coba lagi nanti",
      );
    } finally {
      setIsSendingOtp(false);
    }
  };

  // Handler Management Jadwal
  const handleAddSchedule = () => {
    setSchedules((prev) => [
      ...prev,
      { day: "Senin", startTime: "16:00", endTime: "18:00" },
    ]);
  };

  const parseCoordsFromUrl = (url?: string): L.LatLng | null => {
    if (!url) return null;
    const match = url.match(/q=(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (match) {
      return new L.LatLng(parseFloat(match[1]), parseFloat(match[2]));
    }
    return null;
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

  // Handler Klik Peta & Reverse Geocoding (ArcGIS)
  const handleMapClick = async (lat: number, lng: number) => {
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

      if (!cityOrRegency.toLowerCase().includes("tegal")) {
        toast.error("Hanya boleh memilih lokasi di Kota atau Kabupaten Tegal!");
        return;
      }

      const fullAddress = [
        addressData.Address,
        addressData.Neighborhood ? "Kel. " + addressData.Neighborhood : "",
        addressData.City ? `Kec. ${addressData.City}` : "",
        cityOrRegency,
      ]
        .filter(Boolean)
        .join(", ");

      setSelectedPos(new L.LatLng(lat, lng));
      setMapUrl(`https://www.google.com/maps?q=${lat},${lng}`);
      setAddress(fullAddress);
      toast.success("Alamat berhasil terisi dari peta!");
    } catch (error) {
      console.error("Gagal mengambil data lokasi dari ArcGIS:", error);
      toast.error("Gagal mengambil data lokasi dari peta.");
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Validasi OTP hanya jika BUKAN mode edit
    if (!isEditMode && !otp) {
      toast.error("Silakan masukkan kode OTP yang telah dikirim");
      return;
    }

    // Format Jadwal Latihan ke String Array
    const formattedTrainingInfo = schedules.map(
      (s) => `${s.day} (${s.startTime} - ${s.endTime})`,
    );

    try {
      setLoading(true);

      if (isEditMode) {
        // Objek payload khusus untuk Update / Edit Dojo
        const updatePayload: UpdateDojoPayload = {
          dojoName: `Dojo ${dojoName}`,
          address: address || undefined,
          mapUrl: mapUrl || undefined,
          numberPhone,
          description: description || undefined,
          trainingInfo: formattedTrainingInfo,
          isRegistrationOpen,
        };

        // Ambil ID dojo dari initialData (sesuaikan key id jika berupa _id atau id)
        const dojoId =
          initialData?.dojoId || initialData?.id || initialData?._id;

        if (!dojoId) {
          toast.error("ID Dojo tidak ditemukan!");
          return;
        }

        await updateDojo(dojoId, updatePayload);
        updateDojoStatus("PENDING");

        // Arahkan pengguna kembali ke dashboard
        navigate("/dojo/dashboard");
      } else {
        const payload: CreateDojoPayload & { otp?: string } = {
          dojoName: `Dojo ${dojoName}`,
          email,
          otp,
          address: address || undefined,
          mapUrl: mapUrl || undefined,
          numberPhone,
          description: description || undefined,
          trainingInfo: formattedTrainingInfo,
          isRegistrationOpen,
        };

        await createDojo(payload);
        toast.success("Dojo berhasil dibuat");
        navigate("/login");
      }
    } catch (error: any) {
      console.error("Gagal memproses dojo:", error);
      toast.error(
        error.response?.data?.message ||
          "Terjadi kesalahan saat memproses data dojo",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* SECTION 1: INFORMASI AKUN & KONTAK */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8 space-y-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
          Informasi Akun & Kontak
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Nama Dojo */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nama Dojo
            </label>
            <div className="flex items-center">
              <div className="relative flex-1">
                <Input
                  type="text"
                  placeholder="contoh : Garuda"
                  value={dojoName}
                  onChange={(e) => setDojoName(e.target.value)}
                  minLength={3}
                  maxLength={25}
                  leftIcon={<Building2 size={18} />}
                  required
                />
              </div>
            </div>
            {dojoName && (
              <p className="mt-2 text-sm text-gray-500">
                Akan disimpan sebagai:
                <span className="font-semibold text-gray-900 ml-1">
                  Dojo {dojoName}
                </span>
              </p>
            )}
          </div>

          {/* Sembunyikan Email & OTP jika mode Edit */}
          {!isEditMode && (
            <>
              {/* Email & Tombol Kirim OTP */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Input
                      type="email"
                      placeholder="Masukkan email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      minLength={5}
                      maxLength={50}
                      leftIcon={<Mail size={18} />}
                      required
                    />
                  </div>
                  <Button
                    variant="primary"
                    onClick={handleSendOtp}
                    size="sm"
                    className="h-10 shrink-0"
                    disabled={isSendingOtp || countdown > 0}
                    isLoading={isSendingOtp}
                  >
                    {countdown > 0
                      ? `${countdown}s`
                      : otpSent
                        ? "Kirim Ulang"
                        : "Kirim OTP"}
                  </Button>
                </div>
              </div>

              {/* Input Kode OTP */}
              <Input
                label="Kode OTP"
                type="text"
                placeholder="Masukkan 6 digit OTP"
                value={otp}
                leftIcon={<KeyRound size={18} />}
                maxLength={6}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                required
              />
            </>
          )}

          {/* Nomor HP */}
          <Input
            label="Nomor HP"
            type="text"
            placeholder="08xxxxxxxxxx"
            value={numberPhone}
            leftIcon={<Phone size={18} />}
            minLength={10}
            maxLength={13}
            onChange={(e) =>
              setNumberPhone(e.target.value.replace(/[^0-9]/g, ""))
            }
            required
          />
        </div>

        {/* Deskripsi Dojo */}
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-2">
            Deskripsi Dojo
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            maxLength={250}
            placeholder="Tulis deskripsi singkat mengenai dojo..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white resize-none transition-colors"
          />
        </div>
      </div>

      {/* SECTION 2: PETA LOKASI DOJO */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8 space-y-4 shadow-sm">
        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
          <h3 className="text-lg font-bold text-gray-900">
            Pilih Lokasi Dojo di Peta
          </h3>
          {isGeocoding && (
            <span className="text-xs text-blue-600 font-medium animate-pulse">
              Mengambil data lokasi...
            </span>
          )}
        </div>

        <p className="text-xs text-gray-500">
          * Klik pada area peta di bawah untuk mengisi otomatis alamat lengkap.
        </p>

        <div className="w-full h-80 rounded-2xl overflow-hidden border border-gray-200 z-0 relative">
          <MapContainer
            center={[-6.8694, 109.1402]}
            zoom={12}
            scrollWheelZoom={true}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapEventsHandler />
            {selectedPos && <Marker position={selectedPos} icon={customIcon} />}
          </MapContainer>
        </div>
        <Input
          label="Alamat Lengkap"
          type="text"
          placeholder="Otomatis terisi dari peta"
          value={address}
          className="h-12 bg-gray-50 text-gray-600 cursor-not-allowed"
          readOnly
          leftIcon={<MapPin size={18} />}
        />
      </div>

      {/* SECTION 3: JADWAL LATIHAN & STATUS REGISTRASI */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8 space-y-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
          Jadwal & Status Operasional
        </h3>

        {/* Jadwal Latihan Dinamis */}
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

        {/* Toggle Status Pendaftaran */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-200">
          <div>
            <label className="text-sm font-semibold text-gray-900 block">
              Pendaftaran Anggota
            </label>
            <p className="text-xs text-gray-500">
              {isRegistrationOpen
                ? "Pendaftaran sedang DIBUKA saat dojo dibuat."
                : "Pendaftaran sedang DITUTUP saat dojo dibuat."}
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
      </div>

      {/* SUBMIT BUTTONS */}
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" onClick={() => navigate(-1)}>
          Batal
        </Button>
        <Button type="submit" isLoading={loading}>
          {isEditMode ? "Simpan Perubahan" : "Tambah Dojo"}
        </Button>
      </div>
    </form>
  );
}
