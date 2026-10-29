import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { registerKarateka, updateKarateka } from "@/services/karatekaService";
import type { Gender, Role, Belt, Karateka } from "@/types/karateka";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { getRoutePrefix } from "@/lib/route";
import { X } from "lucide-react";
import { sendOtpEmail } from "@/services/authService";
import { Stepper } from "./step/Stepper";
import { StepPersonal } from "./step/Steppersonal";
import { StepAddress } from "./step/Stepaddress";
import { StepMembership } from "./step/Stepmembership";
import { StepDocument } from "./step/Stepdocuments";
import { StepVerification } from "./step/Stepverification";

interface Props {
  type: "register" | "registeredit";
  karatekaId?: string;
  dojoId?: string;
  initialData?: Karateka;
}

export default function KaratekaRegister({
  type,
  karatekaId,
  dojoId,
  initialData,
}: Props) {
  const navigate = useNavigate();
  const { user, updateStatus } = useAuth();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Jika type === "register", ada 5 step (termasuk OTP).
  // Jika type === "registeredit", OTP dihilangkan sehingga total step hanya 4.
  const totalSteps = type === "register" ? 5 : 4;

  const initialRole = useMemo(() => {
    return initialData?.user?.role || (initialData as any)?.role || "MEMBER";
  }, [initialData]);

  // Step 1: Informasi Pribadi
  const [name, setName] = useState(initialData?.name || "");
  const [nik, setNik] = useState(initialData?.nik || "");
  const [gender, setGender] = useState<Gender>(initialData?.gender || "MALE");
  const [birthPlace, setBirthPlace] = useState(initialData?.birthPlace || "");
  const [birthDate, setBirthDate] = useState(
    initialData?.birthDate?.split("T")[0] || "",
  );
  const [occupation, setOccupation] = useState(
    initialData?.occupation || "PELAJAR",
  );
  const [numberPhone, setNumberPhone] = useState(
    initialData?.numberPhone || "",
  );
  const [parentName, setParentName] = useState(initialData?.parentName || "");

  // Step 2: Alamat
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

  // Step 3: Keanggotaan
  const [belt, setBelt] = useState<Belt>(initialData?.belt || "WHITE_KYU_10");
  const [mshNumber, setMshNumber] = useState(initialData?.mshNumber || "");
  const [role, setRole] = useState<Role>(
    type === "register" || type === "registeredit" ? "MEMBER" : initialRole,
  );
  const todayStr = new Date().toISOString().split("T")[0];
  const [joinedAt, setJoinedAt] = useState(
    initialData?.joinedAt?.split("T")[0] || todayStr,
  );

  // Step 4 & 5: Email, Dokumen & OTP
  const [email, setEmail] = useState(initialData?.user?.email || "");
  const [otp, setOtp] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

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

  // OTP Handler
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

  // Validasi Step
  const validateStep = (step: number) => {
    if (step === 1) {
      if (
        !name ||
        !birthPlace ||
        !birthDate ||
        !nik ||
        !numberPhone ||
        !parentName
      ) {
        toast.error("Mohon lengkapi seluruh data pribadi di Step 1");
        return false;
      }

      if (nik.length !== 16) {
        toast.error("NIK harus terdiri dari 16 digit angka");
        return false;
      }
      const cleanPhone = numberPhone.replace(/\D/g, "");

      if (cleanPhone.length < 10 || cleanPhone.length > 15) {
        toast.error(
          "Nomor HP tidak valid (minimal 10 - 13 digit angka)",
        );
        return false;
      }
    }

    if (step === 2) {
      if (!city || !district || !subDistrict || !streetAddress) {
        toast.error("Mohon lengkapi seluruh detail alamat tempat tinggal");
        return false;
      }
    }

    if (step === 3) {
      if (isBlackBelt && !mshNumber.trim()) {
        toast.error("Nomor MSH wajib diisi untuk pemegang sabuk hitam");
        return false;
      }
    }

    if (step === 4) {
      if (type === "register" && !familyCard) {
        toast.error("Kartu Keluarga wajib diunggah");
        return false;
      }
      if (belt !== "WHITE_KYU_10" && type === "register" && !beltCertificate) {
        toast.error(
          "Sertifikat sabuk terakhir wajib diunggah untuk tingkat di atas Sabuk Putih",
        );
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (currentStep < totalSteps) {
      return;
    }
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;

    if (type === "register") {
      if (!email) {
        toast.error("Email wajib diisi");
        return;
      }
      if (!otp) {
        toast.error("Kode OTP wajib diisi");
        return;
      }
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

      if (type === "register") {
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
          role: "MEMBER" as Role,
          joinedAt: new Date(joinedAt).toISOString(),
          familyCard: familyCard!,
          beltCertificate: beltCertificate ?? undefined,
        };

        await registerKarateka(payloadData, dojoId!);
        toast.success("Pendaftaran berhasil!");
        navigate("/login");
        return;
      }

      // Proses Edit (registeredit)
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

      if (role !== initialRole) editPayload.role = role;
      if (birthDate !== initialData?.birthDate?.split("T")[0])
        editPayload.birthDate = new Date(birthDate).toISOString();
      if (joinedAt !== initialData?.joinedAt?.split("T")[0])
        editPayload.joinedAt = new Date(joinedAt).toISOString();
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
      toast.success("Data karateka berhasil disimpan");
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
    <div className="bg-white rounded-3xl border border-gray-100 p-8 max-w-6xl mx-auto shadow-sm space-y-8">
      {/* STEPPER HEADER */}
      <Stepper currentStep={currentStep} totalSteps={totalSteps} />

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* STEP 1: INFORMASI PRIBADI */}
        {currentStep === 1 && (
          <StepPersonal
            name={name}
            setName={setName}
            gender={gender}
            setGender={setGender}
            birthPlace={birthPlace}
            setBirthPlace={setBirthPlace}
            birthDate={birthDate}
            setBirthDate={setBirthDate}
            occupation={occupation}
            setOccupation={setOccupation}
            nik={nik}
            setNik={setNik}
            numberPhone={numberPhone}
            setNumberPhone={setNumberPhone}
            parentName={parentName}
            setParentName={setParentName}
          />
        )}

        {/* STEP 2: ALAMAT TEMPAT TINGGAL */}
        {currentStep === 2 && (
          <StepAddress
            city={city}
            setCity={setCity}
            district={district}
            setDistrict={setDistrict}
            subDistrict={subDistrict}
            setSubDistrict={setSubDistrict}
            streetAddress={streetAddress}
            setStreetAddress={setStreetAddress}
          />
        )}

        {/* STEP 3: ATRIBUT KEANGGOTAAN */}
        {currentStep === 3 && (
          <StepMembership
            belt={belt}
            setBelt={setBelt}
            mshNumber={mshNumber}
            setMshNumber={setMshNumber}
            role={role}
            setRole={setRole}
            joinedAt={joinedAt}
            setJoinedAt={setJoinedAt}
            isAtLeast12YearsOld={isAtLeast12YearsOld}
            isBlackBelt={isBlackBelt}
            type={type}
          />
        )}

        {/* STEP 4: DOKUMEN PENDUKUNG */}
        {currentStep === 4 && (
          <StepDocument
            type={type}
            belt={belt}
            familyCard={familyCard}
            setFamilyCard={setFamilyCard}
            familyCardPreview={familyCardPreview}
            setFamilyCardPreview={setFamilyCardPreview}
            beltCertificate={beltCertificate}
            setBeltCertificate={setBeltCertificate}
            beltCertificatePreview={beltCertificatePreview}
            setBeltCertificatePreview={setBeltCertificatePreview}
            setActiveModalImage={setActiveModalImage}
          />
        )}

        {/* STEP 5: VERIFIKASI OTP (Hanya untuk type == "register") */}
        {currentStep === 5 && type === "register" && (
          <StepVerification
            email={email}
            setEmail={setEmail}
            otp={otp}
            setOtp={setOtp}
            handleSendOtp={handleSendOtp}
            isSendingOtp={isSendingOtp}
            otpSent={otpSent}
            countdown={countdown}
          />
        )}

        {/* ACTION BUTTONS */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <div>
            {currentStep > 1 ? (
              <Button type="button" variant="outline" onClick={handlePrev}>
                Sebelumnya
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  const routePrefix = user?.role
                    ? getRoutePrefix(user.role)
                    : "";
                  if (user?.role === "ADMIN_DOJO") {
                    navigate("/dojo/anggota");
                  } else {
                    navigate(
                      routePrefix ? `${routePrefix}/dashboard` : "/dashboard",
                    );
                  }
                }}
              >
                Batal
              </Button>
            )}
          </div>

          <div className="flex gap-3">
            {/* Tombol "Selanjutnya" HANYA tampil jika belum di Step Terakhir */}
            {currentStep < totalSteps && (
              <Button type="button" onClick={handleNext}>
                Selanjutnya
              </Button>
            )}

            {/* Tombol "Simpan" HANYA tampil jika sudah berada di Step Terakhir */}
            {currentStep === totalSteps && (
              <Button type="submit" isLoading={loading}>
                {type === "registeredit"
                  ? "Simpan Perubahan"
                  : "Daftar Sekarang"}
              </Button>
            )}
          </div>
        </div>
      </form>

      {/* Modal Preview Gambar Penuh */}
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
    </div>
  );
}
