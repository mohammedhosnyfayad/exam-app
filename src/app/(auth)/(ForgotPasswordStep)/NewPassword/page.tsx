"use client"

// Components & React
import LeftContent from '@/app/_comp/leftContent'
import React from 'react'

// Next.js & form
import Link from "next/link";
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'next/navigation';
import { useRouter } from "next/navigation";
import { Suspense } from "react";

// Server action
import { NewpasswordApi } from '@/app/actions/stepOneEmailVer';


// Shape of the form data
export type NewPasswordData = {
  token: string;
  newPassword: string;
  confirmPassword: string;
};


// The form itself (uses useSearchParams)
function ForgotPasswordForm() {

  const router = useRouter();

  // Get the reset token from the URL
  const dataparams = useSearchParams()
  const token = dataparams.get("token");
  console.log(token);

  // Form setup with default values
  const { handleSubmit, register } = useForm<NewPasswordData>({
    defaultValues: {
      token: token ?? "",
      newPassword: "",
      confirmPassword: ""
    }
  })


  // Send the new password, then go to login if it succeeds
  async function NewPassword(alldata: NewPasswordData) {
    const NewpasswordResp = await NewpasswordApi(alldata);
    console.log(NewpasswordResp);

    if (NewpasswordResp.status === true) {
      router.push("/login");
    }
  }


  return (
    <form
      onSubmit={handleSubmit(NewPassword)}
      className="grid min-h-screen w-full grid-cols-1 bg-white font-mono md:grid-cols-2"
    >

      {/* Left panel */}
      <LeftContent />


      {/* Right panel */}
      <div className="flex min-h-screen items-center justify-center bg-white px-6">
        <div className="w-full max-w-[360px]">

          {/* Title & description */}
          <h1 className="text-3xl font-bold text-slate-800">
            Create a New Password
          </h1>

          <p className="mt-2 mb-8 font-mono text-sm text-slate-500">
            Create a new strong password for your account.
          </p>


          <div className="space-y-5">

            {/* New password field */}
            <div>
              <label className="mb-2 block font-mono text-base text-slate-800">
                New Password
              </label>

              <div className="relative">
                <input
                  {...register("newPassword")}
                  type="text"
                  placeholder="********"
                  className="w-full border border-slate-200 bg-white px-4 py-3.5 pr-12 font-mono text-sm placeholder-slate-400 outline-none"
                />

                {/* Eye-off icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                >
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M3 3l18 18" />
                </svg>
              </div>
            </div>


            {/* Confirm password field */}
            <div>
              <label className="mb-2 block font-mono text-base text-slate-800">
                Confirm New Password
              </label>

              <div className="relative">
                <input
                  {...register("confirmPassword")}
                  type="text"
                  placeholder="********"
                  className="w-full border border-slate-200 bg-white px-4 py-3.5 pr-12 font-mono text-sm placeholder-slate-400 outline-none"
                />

                {/* Eye-off icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                >
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M3 3l18 18" />
                </svg>
              </div>
            </div>

          </div>


          {/* Submit button */}
          <button className="mt-8 w-full bg-[#1a5fff] py-4 font-mono text-sm text-white">
            Reset Password
          </button>


          {/* Sign up link */}
          <p className="mt-8 text-center font-mono text-sm text-slate-500">
            Dont have an account?{" "}
            <a href="#" className="text-[#1a5fff]">
              Create yours
            </a>
          </p>

        </div>
      </div>

    </form>
  )
}


// Page: Suspense is required around useSearchParams
export default function ForgotPssword() {
  return (
    <Suspense fallback={null}>
      <ForgotPasswordForm />
    </Suspense>
  )
}