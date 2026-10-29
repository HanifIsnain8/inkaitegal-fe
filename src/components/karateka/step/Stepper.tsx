import { Check } from "lucide-react";

interface StepperProps {
  currentStep: number;
  totalSteps: number;
}

export function Stepper({ currentStep, totalSteps }: StepperProps) {
  const steps = [
    { id: 1, name: "Informasi Pribadi" },
    { id: 2, name: "Alamat Tinggal" },
    { id: 3, name: "Keanggotaan" },
    { id: 4, name: "Dokumen" },
    ...(totalSteps === 5 ? [{ id: 5, name: "Verifikasi OTP" }] : []),
  ];

  return (
    <div className="w-full py-2 border-b border-gray-100 pb-6">
      <div className="flex items-center justify-between max-w-3xl mx-auto">
        {steps.map((step, idx) => {
          const isDone = currentStep > step.id;
          const isActive = currentStep === step.id;

          return (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs transition-all ${
                    isDone
                      ? "bg-emerald-600 text-white"
                      : isActive
                        ? "bg-gray-900 text-white ring-4 ring-gray-100"
                        : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {isDone ? <Check size={16} /> : step.id}
                </div>
                <span
                  className={`text-[11px] font-medium mt-1.5 ${
                    isActive ? "text-gray-900 font-semibold" : "text-gray-400"
                  }`}
                >
                  {step.name}
                </span>
              </div>

              {idx < steps.length - 1 && (
                <div
                  className={`flex-1 h-[2px] mx-3 mb-5 transition-colors ${
                    step.id < currentStep ? "bg-emerald-600" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
