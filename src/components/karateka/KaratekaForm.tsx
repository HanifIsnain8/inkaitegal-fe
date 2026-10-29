import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import {
  createKarateka,
  registerKarateka,
  updateKarateka,
} from "@/services/karatekaService";
import type { Gender, Role, Belt, Karateka } from "@/types/karateka";
import { Select } from "../ui/Select";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { getRoutePrefix } from "@/lib/route";
import REGION_DATA from "@/utils/region";
import { Eye, Trash2, X, CheckCircle2, KeyRound } from "lucide-react";
import { sendOtpEmail } from "@/services/authService";

interface Props {
  type: "create" | "edit" | "register" | "registeredit";
  karatekaId?: string;
  dojoId?: string;
  initialData?: Karateka;
}

export default function KaratekaForm({
  type,
  karatekaId,
  dojoId,
  initialData,
}: Props) {
  const navigate = useNavigate();
  const { user, updateStatus } = useAuth();
  const [loading, setLoading] = useState(false);

  const initialRole = useMemo(() => {
    return initialData?.user?.role || (initialData as any)?.role || "MEMBER";
  }, [initialData]);

  const [name, setName] = useState(initialData?.name || "");
  const [nik, setNik] = useState(initialData?.nik || "");
  const [email, setEmail] = useState(initialData?.user?.email || "");
  const [otp, setOtp] = useState("");
  const [gender, setGender] = useState<Gender>(initialData?.gender || "MALE");
  const [birthPlace, setBirthPlace] = useState(initialData?.birthPlace || "");
  const [birthDate, setBirthDate] = useState(
    initialData?.birthDate?.split("T")[0] || "",
  );
  const [occupation, setOccupation] = useState(
    initialData?.occupation || "PELAJAR",
  );

  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const [parentName, setParentName] = useState(initialData?.parentName || "");
  const [familyCard, setFamilyCard] = useState<File | null>(null);
  const [familyCardPreview, setFamilyCardPreview] = useState<string>(
    (initialData as any)?.birthCertificateUrl ||
      (initialData as any)?.familyCardUrl ||
      "",
  );

  const [beltCertificate, setBeltCertificate] = useState<File | null>(null);
  const [beltCertificatePreview, setBeltCertificatePreview] = useState<string>(
    (initialData as any)?.beltCertificateUrl || "",
  );

  const [activeModalImage, setActiveModalImage] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const parsedAddress = useMemo(() => {
    if (!initialData?.address) {
      return { streetAddress: "", subDistrict: "", district: "", city: "" };
    }
    const parts = initialData.address.split(",").map((s) => s.trim());
    if (parts.length >= 4) {
      return {
        streetAddress: parts.slice(0, parts.length - 3).join(", "),
        subDistrict: parts[parts.length - 3].replace(/^Kel\.\s*/i, ""),
        district: parts[parts.length - 2].replace(/^Kec\.\s*/i, ""),
        city: parts[parts.length - 1],
      };
    }
    return {
      streetAddress: initialData.address,
      subDistrict: "",
      district: "",
      city: "",
    };
  }, [initialData?.address]);
  const [city, setCity] = useState(parsedAddress.city);
  const [district, setDistrict] = useState(parsedAddress.district);
  const [subDistrict, setSubDistrict] = useState(parsedAddress.subDistrict);
  const [streetAddress, setStreetAddress] = useState(
    parsedAddress.streetAddress,
  );
  const [numberPhone, setNumberPhone] = useState(
    initialData?.numberPhone || "",
  );
  const [belt, setBelt] = useState<Belt>(initialData?.belt || "WHITE_KYU_10");
  const [mshNumber, setMshNumber] = useState(initialData?.mshNumber || "");
  const [role, setRole] = useState<Role>(
    type === "register" || type === "registeredit" ? "MEMBER" : initialRole,
  );
  const todayStr = new Date().toISOString().split("T")[0];
  const [joinedAt, setJoinedAt] = useState(
    initialData?.joinedAt?.split("T")[0] || todayStr,
  );

  const handleSendOtp = async () => {
    if (!email) {
      toast.error("Silakan isi alamat email terlebih dahulu");
      return;
    }

    try {
      setIsSendingOtp(true);

      // Panggil service API kirim OTP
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

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || "");
      setNik(initialData.nik || "");
      setEmail(initialData.user?.email || "");
      setGender(initialData.gender || "MALE");
      setBirthPlace(initialData.birthPlace || "");
      setBirthDate(initialData.birthDate?.split("T")[0] || "");
      setOccupation(initialData.occupation || "PELAJAR");
      setParentName(initialData.parentName || "");
      setFamilyCardPreview(
        (initialData as any)?.birthCertificateUrl ||
          (initialData as any)?.familyCardUrl ||
          "",
      );
      setBeltCertificatePreview((initialData as any)?.beltCertificateUrl || "");
      setNumberPhone(initialData.numberPhone || "");
      setBelt(initialData.belt || "WHITE_KYU_10");
      setMshNumber(initialData.mshNumber || "");
      setJoinedAt(initialData.joinedAt?.split("T")[0] || todayStr);
      setCity(parsedAddress.city);
      setDistrict(parsedAddress.district);
      setSubDistrict(parsedAddress.subDistrict);
      setStreetAddress(parsedAddress.streetAddress);

      if (type !== "register" && type !== "registeredit") {
        setRole(initialRole);
      }
    }
  }, [initialData, parsedAddress, initialRole, type, todayStr]);

  useEffect(() => {
    return () => {
      if (familyCardPreview && familyCardPreview.startsWith("blob:")) {
        URL.revokeObjectURL(familyCardPreview);
      }
      if (
        beltCertificatePreview &&
        beltCertificatePreview.startsWith("blob:")
      ) {
        URL.revokeObjectURL(beltCertificatePreview);
      }
    };
  }, [familyCardPreview, beltCertificatePreview]);

  const districtOptions = useMemo(() => {
    return city && REGION_DATA[city] ? Object.keys(REGION_DATA[city]) : [];
  }, [city]);

  const subDistrictOptions = useMemo(() => {
    return city && district && REGION_DATA[city]?.[district]
      ? REGION_DATA[city][district]
      : [];
  }, [city, district]);

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
    setDistrict("");
    setSubDistrict("");
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDistrict(e.target.value);
    setSubDistrict("");
  };

  const isBlackBelt = belt.startsWith("BLACK_");

  const isAtLeast12YearsOld = useMemo(() => {
    if (!birthDate) return false;
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age >= 12;
  }, [birthDate]);

  useEffect(() => {
    if (!isAtLeast12YearsOld && isBlackBelt) {
      setBelt("WHITE_KYU_10");
      toast.warning(
        "Sabuk Hitam hanya diperuntukkan bagi anggota berusia minimal 12 tahun",
      );
    }
    if (!isBlackBelt) {
      setMshNumber("");
      if (role === "COACH" && type !== "register" && type !== "registeredit") {
        setRole("MEMBER");
      }
    }
  }, [belt, isBlackBelt, role, isAtLeast12YearsOld, type]);

  const maxBirthDate = useMemo(() => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 4);
    return date.toISOString().split("T")[0];
  }, []);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: (file: File | null) => void,
    setPreview: (url: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    const maxSize = 500 * 1024; // 500 KB

    if (!allowedTypes.includes(file.type)) {
      toast.error("Format berkas harus berupa gambar (JPG atau PNG)");
      e.target.value = "";
      return;
    }

    if (file.size > maxSize) {
      toast.error("Ukuran berkas maksimal 500 KB");
      e.target.value = "";
      return;
    }

    setPreview(URL.createObjectURL(file));
    setFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (nik.length !== 16) {
      toast.error("NIK harus terdiri dari 16 digit angka");
      return;
    }

    if ((type === "create" || type === "register") && !familyCard) {
      toast.error("Kartu Keluarga wajib diunggah");
      return;
    }

    if (
      belt !== "WHITE_KYU_10" &&
      (type === "create" || type === "register") &&
      !beltCertificate
    ) {
      toast.error(
        "Sertifikat sabuk terakhir wajib diunggah untuk tingkat di atas Sabuk Putih",
      );
      return;
    }

    if (isBlackBelt && !isAtLeast12YearsOld) {
      toast.error("Anggota belum berusia 12 tahun untuk memegang Sabuk Hitam");
      return;
    }

    if (isBlackBelt && !mshNumber.trim()) {
      toast.error("Nomor MSH wajib diisi untuk pemegang sabuk hitam");
      return;
    }

    const fullAddress = [
      streetAddress,
      subDistrict ? `Kel. ${subDistrict}` : "",
      district ? `Kec. ${district}` : "",
      city,
    ]
      .filter(Boolean)
      .join(", ");

    try {
      setLoading(true);

      const payloadData = {
        name,
        nik,
        email,
        otp,
        gender,
        birthPlace,
        birthDate: new Date(birthDate).toISOString(),
        address: fullAddress,
        numberPhone,
        occupation,
        parentName,
        belt,
        mshNumber: isBlackBelt ? mshNumber : undefined,
        role: type === "register" ? "MEMBER" : role,
        joinedAt: new Date(joinedAt).toISOString(),
        familyCard: familyCard!,
        beltCertificate: beltCertificate ?? undefined,
      };

      if (type === "register") {
        await registerKarateka(payloadData, dojoId!);
        toast.success("Pendaftaran berhasil!");
        navigate("/login");
        return;
      }

      if (type === "create") {
        await createKarateka(payloadData);
        toast.success("Data karateka berhasil disimpan");
        navigate("/dojo/anggota");
        return;
      }

      const editPayload: Record<string, any> = {};

      if (name !== initialData?.name) editPayload.name = name;
      if (nik !== initialData?.nik) editPayload.nik = nik;
      if (email !== initialData?.user?.email) editPayload.email = email;
      if (gender !== initialData?.gender) editPayload.gender = gender;
      if (birthPlace !== initialData?.birthPlace)
        editPayload.birthPlace = birthPlace;
      if (fullAddress !== initialData?.address)
        editPayload.address = fullAddress;
      if (numberPhone !== initialData?.numberPhone)
        editPayload.numberPhone = numberPhone;
      if (occupation !== initialData?.occupation)
        editPayload.occupation = occupation;
      if (parentName !== initialData?.parentName)
        editPayload.parentName = parentName;
      if (belt !== initialData?.belt) editPayload.belt = belt;
      if (mshNumber !== (initialData?.mshNumber || ""))
        editPayload.mshNumber = mshNumber;

      if (role !== initialRole) {
        editPayload.role = role;
      }

      if (birthDate !== initialData?.birthDate?.split("T")[0]) {
        editPayload.birthDate = new Date(birthDate).toISOString();
      }

      if (joinedAt !== initialData?.joinedAt?.split("T")[0]) {
        editPayload.joinedAt = new Date(joinedAt).toISOString();
      }

      if (familyCard) editPayload.familyCard = familyCard;
      if (beltCertificate) editPayload.beltCertificate = beltCertificate;

      if (Object.keys(editPayload).length === 0) {
        toast.info("Tidak ada perubahan data yang disimpan");
        return;
      }

      await updateKarateka(karatekaId!, editPayload);
      if (type === "registeredit" || initialData?.status === "REJECTED") {
        updateStatus("PENDING");
      }
      toast.success("Data karateka berhasil diperbaharui");
      const routePrefix = user?.role ? getRoutePrefix(user.role) : "";
      if (user?.role === "ADMIN_DOJO") {
        navigate("/dojo/anggota");
      } else {
        navigate(routePrefix ? `${routePrefix}/dashboard` : "/dashboard");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
          "Terjadi kesalahan saat menyimpan data",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-gray-100 p-8 max-w-6xl mx-auto shadow-sm space-y-8"
    >
      {/* SECTION INFORMASI PRIBADI */}
      <div className="space-y-5">
        <div className="border-b border-gray-100 pb-2">
          <h3 className="font-semibold text-gray-900 text-base">
            Informasi Pribadi
          </h3>
          <p className="text-xs text-gray-500">
            Data identitas dasar dari karateka.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 items-start">
          <Input
            label="Nama Lengkap"
            placeholder="Masukkan nama"
            value={name}
            onChange={(e) => setName(e.target.value.toUpperCase())}
            required
            minLength={2}
            maxLength={60}
          />

          <Select
            label="Jenis Kelamin"
            value={gender}
            onChange={(e) => setGender(e.target.value as Gender)}
          >
            <option value="MALE">Laki-laki</option>
            <option value="FEMALE">Perempuan</option>
          </Select>

          <Input
            label="Tempat Lahir"
            placeholder="Contoh: Tegal"
            value={birthPlace}
            onChange={(e) => setBirthPlace(e.target.value.toUpperCase())}
            required
            maxLength={30}
          />

          <Input
            type="date"
            label="Tanggal Lahir"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            required
            max={maxBirthDate}
          />

          <Select
            label="Pekerjaan"
            value={occupation}
            onChange={(e) => setOccupation(e.target.value)}
          >
            <option value="BELUM_SEKOLAH">Belum / Tidak Sekolah</option>
            <option value="PELAJAR">Pelajar (SD/SMP/SMA)</option>
            <option value="MAHASISWA">Mahasiswa</option>
            <option value="KARYAWAN_SWASTA">Karyawan Swasta</option>
            <option value="PNS">PNS / ASN</option>
            <option value="TNI_POLRI">TNI / POLRI</option>
            <option value="WIRAUSAHA">Wirausaha</option>
            <option value="LAINNYA">Lainnya</option>
          </Select>

          <Input
            type="text"
            label="NIK (Nomor Induk Kependudukan)"
            placeholder="Masukkan 16 digit NIK"
            value={nik}
            onChange={(e) => setNik(e.target.value.replace(/\D/g, ""))}
            required
            minLength={16}
            maxLength={16}
          />

          {type !== "edit" && type !== "registeredit" && (
            <>
              <div>
                <div className="flex items-end gap-2">
                  <div className="relative flex-1">
                    <Input
                      type="email"
                      label="Email"
                      placeholder="contoh@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      minLength={5}
                      maxLength={50}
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
                <p className="mt-1 text-[11px] text-gray-400">
                  *Jika belum memiliki email pribadi, isikan milik orang
                  tua/wali.
                </p>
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

          <div>
            <Input
              label="No HP karateka"
              placeholder="Contoh: 08xxxxxxxxx"
              value={numberPhone}
              onChange={(e) =>
                setNumberPhone(e.target.value.replace(/\D/g, "").slice(0, 13))
              }
              minLength={10}
              required
            />
            <p className="mt-1 text-[11px] text-gray-400">
              *Jika belum memiliki No HP pribadi, isikan milik orang tua/wali.
            </p>
          </div>

          <Input
            label="Nama Orang Tua / Wali"
            placeholder="Masukkan nama orang tua/wali"
            value={parentName}
            required
            onChange={(e) => setParentName(e.target.value)}
          />
        </div>
      </div>

      {/* SECTION ALAMAT LENGKAP */}
      <div className="space-y-5">
        <div className="border-b border-gray-100 pb-2">
          <h3 className="font-semibold text-gray-900 text-base">
            Alamat Tempat Tinggal
          </h3>
          <p className="text-xs text-gray-500">
            Rincian domisili atau tempat tinggal karateka.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <Select
            label="Kota / Kabupaten"
            value={city}
            onChange={handleCityChange}
            required
          >
            <option value="">Pilih Kota/Kabupaten</option>
            {Object.keys(REGION_DATA).map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </Select>

          <Select
            label="Kecamatan"
            value={district}
            onChange={handleDistrictChange}
            disabled={!city}
            required
          >
            <option value="">
              {city
                ? "Pilih Kecamatan"
                : "Pilih Kota/Kabupaten terlebih dahulu"}
            </option>
            {districtOptions.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </Select>

          <Select
            label="Kelurahan / Desa"
            value={subDistrict}
            onChange={(e) => setSubDistrict(e.target.value)}
            disabled={!district}
            required
          >
            <option value="">
              {district
                ? "Pilih Kelurahan/Desa"
                : "Pilih Kecamatan terlebih dahulu"}
            </option>
            {subDistrictOptions.map((subDist) => (
              <option key={subDist} value={subDist}>
                {subDist}
              </option>
            ))}
          </Select>

          <Input
            label="Jalan / RT / RW / No. Rumah"
            placeholder="Contoh: Jl. Merpati No. 12 RT 01/RW 02"
            value={streetAddress}
            onChange={(e) => setStreetAddress(e.target.value)}
            required
            maxLength={150}
          />
        </div>
      </div>

      {/* SECTION ATRIBUT KEANGGOTAAN */}
      <div className="space-y-5">
        <div className="border-b border-gray-100 pb-2">
          <h3 className="font-semibold text-gray-900 text-base">
            Atribut Keanggotaan
          </h3>
          <p className="text-xs text-gray-500">
            Tingkatan sabuk, nomor registrasi, dan peran karateka.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <Select
            label="Tingkat Sabuk"
            value={belt}
            onChange={(e) => setBelt(e.target.value as Belt)}
          >
            <option value="WHITE_KYU_10">Putih Kyu 10</option>
            <option value="WHITE_KYU_9">Putih Kyu 9</option>
            <option value="YELLOW_KYU_8">Kuning Kyu 8</option>
            <option value="YELLOW_KYU_7">Kuning Kyu 7</option>
            <option value="GREEN_KYU_6">Hijau Kyu 6</option>
            <option value="BLUE_KYU_5">Biru Kyu 5</option>
            <option value="BLUE_KYU_4">Biru Kyu 4</option>
            <option value="BROWN_KYU_3">Coklat Kyu 3</option>
            <option value="BROWN_KYU_2">Coklat Kyu 2</option>
            <option value="BROWN_KYU_1">Coklat Kyu 1</option>
            <option value="BLACK_ONE" disabled={!isAtLeast12YearsOld}>
              Hitam DAN I {!isAtLeast12YearsOld && "(Min. 12 Tahun)"}
            </option>
            <option value="BLACK_TWO" disabled={!isAtLeast12YearsOld}>
              Hitam DAN II {!isAtLeast12YearsOld && "(Min. 12 Tahun)"}
            </option>
            <option value="BLACK_THREE" disabled={!isAtLeast12YearsOld}>
              Hitam DAN III {!isAtLeast12YearsOld && "(Min. 12 Tahun)"}
            </option>
            <option value="BLACK_FOUR" disabled={!isAtLeast12YearsOld}>
              Hitam DAN IV {!isAtLeast12YearsOld && "(Min. 12 Tahun)"}
            </option>
            <option value="BLACK_FIVE" disabled={!isAtLeast12YearsOld}>
              Hitam DAN V {!isAtLeast12YearsOld && "(Min. 12 Tahun)"}
            </option>
            <option value="BLACK_SIX" disabled={!isAtLeast12YearsOld}>
              Hitam DAN VI {!isAtLeast12YearsOld && "(Min. 12 Tahun)"}
            </option>
            <option value="BLACK_SEVEN" disabled={!isAtLeast12YearsOld}>
              Hitam DAN VII {!isAtLeast12YearsOld && "(Min. 12 Tahun)"}
            </option>
            <option value="BLACK_EIGHT" disabled={!isAtLeast12YearsOld}>
              Hitam DAN VIII {!isAtLeast12YearsOld && "(Min. 12 Tahun)"}
            </option>
            <option value="BLACK_NINE" disabled={!isAtLeast12YearsOld}>
              Hitam DAN IX {!isAtLeast12YearsOld && "(Min. 12 Tahun)"}
            </option>
            <option value="BLACK_TEN" disabled={!isAtLeast12YearsOld}>
              Hitam DAN X {!isAtLeast12YearsOld && "(Min. 12 Tahun)"}
            </option>
          </Select>

          {isBlackBelt && (
            <Input
              label="Nomor MSH (Majelis Sabuk Hitam)"
              placeholder="Masukkan nomor MSH"
              value={mshNumber}
              onChange={(e) => setMshNumber(e.target.value)}
              maxLength={10}
              required
            />
          )}

          {type !== "register" && type !== "registeredit" && (
            <Select
              label="Role"
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
            >
              <option value="MEMBER">Anggota</option>
              {isBlackBelt && <option value="COACH">Pelatih</option>}
            </Select>
          )}

          <Input
            type="date"
            label="Tanggal Bergabung dengan Inkai"
            value={joinedAt}
            onChange={(e) => setJoinedAt(e.target.value)}
            max={todayStr}
            required
          />
        </div>
      </div>

      {/* SECTION DOKUMEN PENDUKUNG */}
      <div className="space-y-5">
        <div className="border-b border-gray-100 pb-2">
          <h3 className="font-semibold text-gray-900 text-base">
            Dokumen Pendukung
          </h3>
          <p className="text-xs text-gray-500">
            Unggah dokumen pendukung sesuai ketentuan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Kartu Keluarga */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Kartu Keluarga{" "}
                {(type === "create" || type === "register") && (
                  <span className="text-red-500">*</span>
                )}
              </label>
              <span className="text-[11px] text-gray-400">
                Format: JPG, PNG (Maks. 500 KB)
              </span>
            </div>

            <div className="space-y-3">
              <input
                type="file"
                accept="image/png, image/jpeg, image/jpg"
                onChange={(e) =>
                  handleFileChange(e, setFamilyCard, setFamilyCardPreview)
                }
                required={type === "create" || type === "register"}
                className="block w-full text-xs text-gray-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 file:cursor-pointer cursor-pointer border border-gray-200 rounded-xl p-1 transition-all"
              />

              {familyCardPreview && (
                <div className="relative group border border-gray-200 rounded-2xl p-2 bg-gray-50/50 hover:border-gray-300 transition-all shadow-sm">
                  <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gray-900/5 flex items-center justify-center">
                    <img
                      src={familyCardPreview}
                      alt="Preview Kartu Keluarga"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveModalImage({
                            url: familyCardPreview,
                            title: "Kartu Keluarga",
                          })
                        }
                        className="p-2 bg-white/90 hover:bg-white text-gray-800 rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
                      >
                        <Eye size={14} /> Lihat Penuh
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFamilyCard(null);
                          setFamilyCardPreview("");
                        }}
                        className="p-2 bg-red-500/90 hover:bg-red-600 text-white rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
                      >
                        <Trash2 size={14} /> Hapus
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-2 pt-2 text-[11px] text-gray-500">
                    <span className="truncate max-w-[180px] font-medium text-gray-700">
                      {familyCard
                        ? familyCard.name
                        : "Kartu Keluarga Tersimpan"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      <CheckCircle2 size={12} /> Siap
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sertifikat Sabuk Terakhir */}
          {belt !== "WHITE_KYU_10" && (
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Sertifikat Sabuk Terakhir{" "}
                  <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] text-gray-400">
                  Format: JPG, PNG (Maks. 500 KB)
                </span>
              </div>
              <div className="space-y-3">
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/jpg"
                  required={type === "create" || type === "register"}
                  onChange={(e) =>
                    handleFileChange(
                      e,
                      setBeltCertificate,
                      setBeltCertificatePreview,
                    )
                  }
                  className="block w-full text-xs text-gray-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 file:cursor-pointer cursor-pointer border border-gray-200 rounded-xl p-1 transition-all"
                />

                {beltCertificatePreview && (
                  <div className="relative group border border-gray-200 rounded-2xl p-2 bg-gray-50/50 hover:border-gray-300 transition-all shadow-sm">
                    <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gray-900/5 flex items-center justify-center">
                      <img
                        src={beltCertificatePreview}
                        alt="Preview Sertifikat Sabuk"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveModalImage({
                              url: beltCertificatePreview,
                              title: "Sertifikat Sabuk Terakhir",
                            })
                          }
                          className="p-2 bg-white/90 hover:bg-white text-gray-800 rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
                        >
                          <Eye size={14} /> Lihat Penuh
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setBeltCertificate(null);
                            setBeltCertificatePreview("");
                          }}
                          className="p-2 bg-red-500/90 hover:bg-red-600 text-white rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
                        >
                          <Trash2 size={14} /> Hapus
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between px-2 pt-2 text-[11px] text-gray-500">
                      <span className="truncate max-w-[180px] font-medium text-gray-700">
                        {beltCertificate
                          ? beltCertificate.name
                          : "Sertifikat Sabuk Tersimpan"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                        <CheckCircle2 size={12} /> Siap
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/dojo/anggota")}
        >
          Batal
        </Button>
        <Button type="submit" isLoading={loading}>
          {type === "edit" || type === "registeredit"
            ? "Simpan Perubahan"
            : type === "register"
              ? "Daftar Sekarang"
              : "Tambah karateka"}
        </Button>
      </div>

      {/* Modal Preview Gambar Penuh (Shared Modal) */}
      {activeModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActiveModalImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl p-3 flex flex-col gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-2 pt-1 border-b border-gray-100 pb-2">
              <h4 className="text-sm font-semibold text-gray-800">
                Pratinjau: {activeModalImage.title}
              </h4>
              <button
                type="button"
                onClick={() => setActiveModalImage(null)}
                className="w-8 h-8 hover:bg-gray-100 text-gray-500 rounded-full flex items-center justify-center text-sm font-bold transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <div className="overflow-auto max-h-[80vh] flex items-center justify-center bg-gray-50 rounded-xl p-2">
              <img
                src={activeModalImage.url}
                alt={`Preview Full ${activeModalImage.title}`}
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
