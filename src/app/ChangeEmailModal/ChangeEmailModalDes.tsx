"use client"

// React, form & data fetching
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Emailchangefucn } from "../actions/stepOneEmailVer";
import { useMutation } from "@tanstack/react-query";
import VerifyOtpModal from "../VerifyOtpModal/VerifyOtpModal";


// Shape of the form data
type FormValues = {
  newEmail: string;
};

// Props coming from the parent
type Props = {
  setStep: React.Dispatch<React.SetStateAction<"email" | "otp" | null>>;
  email: (email: string) => void;
};


export default function ChangeEmailModal({setStep , email}:Props) {
    //   const [isopen , setisopen] = useState(false)

    // Form setup
    const {handleSubmit , register} = useForm<FormValues>({
        defaultValues:{
            newEmail:""
        }
    })


    // On submit: send the code and pass the new email to the parent
    function handelsendcode(Data:FormValues){
        mutate(Data)
        email(Data.newEmail);
    }


    // Request the email change
    const {mutate  , error} = useMutation({
        mutationFn:Emailchangefucn,

        // Success: move to the OTP step
        onSuccess:((suc)=>{
            setStep("otp")
            console.log(suc);
        }),

        // Error: log the message
        onError:((error)=>{
            console.log(error.message);
        })
    })


  return (
    // Dark overlay
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

      <form
        onSubmit={handleSubmit(handelsendcode)}
        className="relative w-full max-w-[520px] bg-white shadow-xl"
      >

        {/* Close */}
        <button
          type="button"
          onClick={() => setStep(null)}
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>


        {/* Body */}
        <div className="px-8 pt-8 pb-10">

          {/* Stepper */}
          <div className="flex items-center mb-8">
            <span className="h-3 w-3 rotate-45 bg-blue-600 shrink-0" />
            <span className="flex-1 border-t-2 border-dotted border-blue-500 mx-1" />
            <span className="h-3 w-3 rotate-45 border-2 border-blue-600 bg-white shrink-0" />
          </div>


          {/* Titles */}
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Change Email</h2>

          <h3 className="text-2xl font-semibold text-blue-600 mb-8">Enter your new email</h3>


          {/* Email field */}
          <label htmlFor="email" className="block font-mono text-base text-gray-800 mb-2">
            Email
          </label>

          <input
            required
            {...register("newEmail")}
            id="email"
            type="email"
            placeholder="user@example.com"
            className="w-full border border-gray-200 px-3 py-3 font-mono text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:border-blue-600"
          />
        </div>


        {/* Error message */}
        {error && (
          <p className="m-3 mt-0 text-[12px] text-center text-red-500">
            {error.message}
          </p>
        )}


        {/* Footer */}
        <div className="border-t border-gray-200 bg-gray-50 px-6 py-6">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 bg-blue-600 py-3 font-mono text-sm text-white hover:bg-blue-700"
          >
            Next

            {/* Arrow icon */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

      </form>
    </div>
  );
}