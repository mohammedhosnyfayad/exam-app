"use client"
import { useRef } from "react";
import { useForm } from "react-hook-form";
type OtpForm = {
  code: string;
};
type Props = {
  email: string;
  setStep: React.Dispatch<React.SetStateAction<"email" | "otp" | null>>;
};

export default function VerifyOtpModal({ email, setStep }: Props)  {

  const { setValue } = useForm<OtpForm>({

  })

  const nuninput = [1, 2, 3, 4, 5, 6]
  const inputref = useRef<(HTMLInputElement | null)[]>([]);
  const allvalues: string[] = [];
  function handelsendcode(
    event: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) {
    const value = event.currentTarget.value
    if (value && inputref.current[index + 1]) {
      inputref.current[index + 1]?.focus()
    }
  }

  function handeldelete(event: React.KeyboardEvent<HTMLInputElement>, index: number) {
    const value = event.currentTarget.value

    if (event.key === "Backspace" && inputref.current[index - 1]) {
      if (value === "") {
        inputref.current[index - 1]?.focus()
      }
    }
  }
  function handelpaste(
    event: React.ClipboardEvent<HTMLInputElement>,
    index: number
  ) {
    const datapaste = event.clipboardData.getData("text")
    console.log(datapaste);

  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <form className="relative w-full max-w-[520px] bg-white shadow-xl">
        {/* Close */}
        <button className="absolute right-4 top-4 text-gray-500 hover:text-gray-800">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Body */}
        <div className="px-8 pt-8 pb-10">
          {/* Stepper */}
          <div className="flex items-center mb-8">
            <span className="h-3 w-3 rotate-45 bg-blue-600 shrink-0" />
            <span className="flex-1 h-px bg-blue-600 mx-1" />
            <span className="h-3 w-3 rotate-45 bg-blue-600 ring-4 ring-blue-100 shrink-0" />
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-6">Change Email</h2>

          <h3 className="text-2xl font-semibold text-blue-600 mb-3">Verify OTP</h3>

          <p className="font-mono text-sm text-gray-500 mb-8 leading-relaxed">
            Please enter the 6-digits code we have sent to:
            <br />
            <span className="text-gray-800">user@example.com.</span>{" "}
            <a href="#" className="font-semibold text-blue-600 underline">
              Edit
            </a>
          </p>

          {/* OTP */}
          <div className="flex justify-center gap-3 mb-6">
            {nuninput.map((input, index) => {
              return <input

                ref={(ele) => {
                  inputref.current[index] = ele
                }}
                onChange={(elemnt) => {
                  allvalues[index] = elemnt.target.value
                  handelsendcode(elemnt, index)
                  setValue("code", allvalues.join(""))

                }}
                onKeyDown={((elemnt) => {
                  handeldelete(elemnt, index)
                })}
                onPaste={((event) => {
                  handelpaste(event, index)
                })}
                key={index} type="text" maxLength={1} className="h-11 w-11 border border-gray-200 text-center font-mono text-base text-gray-800 outline-none focus:border-blue-600" />

            })}
          </div>

          <p className="text-center font-mono text-sm text-gray-500">
            You can request another code in: 60s
          </p>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 bg-gray-50 px-6 py-6">
          <button className="w-full bg-blue-600 py-3 font-mono text-sm text-white hover:bg-blue-700">
            Verify Code
          </button>
        </div>
      </form>
    </div>
  );
}