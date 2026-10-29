import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { KeyRound } from "lucide-react";

interface StepVerificationProps {
  email: string;
  setEmail: (v: string) => void;
  otp: string;
  setOtp: (v: string) => void;
  handleSendOtp: () => void;
  isSendingOtp: boolean;
  otpSent: boolean;
  countdown: number;
}

export function StepVerification(props: StepVerificationProps) {
  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      <div className="border-b border-gray-100 pb-2">
        <h3 className="font-semibold text-gray-900 text-base">
          Verifikasi Kontak & Keamanan
        </h3>
        <p className="text-xs text-gray-500">
          Kirimkan kode verifikasi ke email sebelum menyelesaikan pendaftaran.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5 items-start">
        <div>
          <div className="flex items-end gap-2">
            <div className="relative flex-1">
              <Input
                type="email"
                label="Email"
                placeholder="contoh@email.com"
                value={props.email}
                onChange={(e) => props.setEmail(e.target.value)}
                required
                minLength={5}
                maxLength={50}
              />
            </div>
            <Button
              type="button"
              variant="primary"
              onClick={props.handleSendOtp}
              size="sm"
              className="h-10 shrink-0"
              disabled={props.isSendingOtp || props.countdown > 0}
              isLoading={props.isSendingOtp}
            >
              {props.countdown > 0
                ? `${props.countdown}s`
                : props.otpSent
                  ? "Kirim Ulang"
                  : "Kirim OTP"}
            </Button>
          </div>
          <p className="mt-1 text-[11px] text-gray-400">
            *Jika belum memiliki email pribadi, isikan milik orang tua/wali.
          </p>
        </div>

        <Input
          label="Kode OTP"
          type="text"
          placeholder="Masukkan 6 digit OTP"
          value={props.otp}
          leftIcon={<KeyRound size={18} />}
          maxLength={6}
          onChange={(e) => props.setOtp(e.target.value.replace(/\D/g, ""))}
          required
        />
      </div>
    </div>
  );
}
