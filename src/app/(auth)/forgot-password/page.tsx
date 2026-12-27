"use client"

// Components & React
import LeftContent from '@/app/(auth)/_components/LeftContent'
import React from 'react'

// Next.js, form & data fetching
import Link from "next/link";
import { useForm } from 'react-hook-form';
import { PasswordResetApi } from '@/app/actions/stepOneEmailVer';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';


// Shape of the form data
export type ResetPasswordData = {
  email: string;
  redirectUrl: string;
};


export default function Page() {

  // Form setup: redirectUrl is where the email link will open
  const { handleSubmit, register } = useForm<ResetPasswordData>({
    defaultValues: {
      email: "",
      redirectUrl: `${process.env.NEXT_PUBLIC_APP_URL}/forgot-password/new-password`
    }
  })

  const router = useRouter()


  // Runs on form submit
  function SendResetpassword(alldata: ResetPasswordData) {
    mutate(alldata)
  }


  // Send the reset request
  const { mutate, data: alldatashow } = useMutation({
    mutationFn: PasswordResetApi,

    // Success: go to the "link sent" page with the email
    onSuccess: (usc, variables) => {

      router.push(`/forgot-password/reset-link-sent?email=${encodeURIComponent(variables.email)}`);
    },

    // Error: just log it
    onError: ((er) => {
    })
  })


  return (
    <form
      onSubmit={handleSubmit(SendResetpassword)}
      className="grid min-h-screen w-full grid-cols-1 bg-white font-mono md:grid-cols-2"
    >

      {/* Left panel */}
      <LeftContent />


      {/* Right panel */}
      <div className="flex min-h-screen items-center justify-center bg-white px-6">
        <div className="w-full max-w-[360px]">

          {/* Title & description */}
          <h1 className="text-3xl font-bold text-slate-800">Forgot Password</h1>

          <p className="mt-2 mb-10 font-mono text-sm leading-relaxed text-slate-500">
            Dont worry, we will help you recover your account.
          </p>


          {/* Email field */}
          <label className="mb-2 block font-mono text-base text-slate-800">
            Email
          </label>

          <input
            {...register("email")}
            type="email"
            placeholder="user@example.com"
            className="w-full border border-slate-200 bg-white px-4 py-3.5 font-mono text-sm placeholder-slate-400 outline-none"
          />


          {/* Submit button */}
          <button
            type="submit"
            className="mt-8 flex w-full items-center justify-center gap-2 bg-[#1a5fff] py-4 font-mono text-sm text-white"
          >
            Next

            {/* Arrow icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>


          {/* Sign up link */}
          <p className="mt-8 text-center font-mono text-sm text-slate-500">
            Dont have an account?{" "}
            <Link href="/register" className="text-[#1a5fff]">
              Create yours
            </Link>
          </p>

        </div>
      </div>

    </form>
  )
}
