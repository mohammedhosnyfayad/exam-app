"use client"

// Components & React
import LeftContent from '@/app/(auth)/_components/LeftContent'
import React, { useEffect } from 'react'

// Next.js
import Link from "next/link";
import { useSearchParams } from 'next/navigation';
import { Suspense } from "react";
import { useRouter } from 'next/navigation';


// The page content (uses useSearchParams)
function ResetLinkSentContent() {

  // Get the email from the URL
  const dataparams = useSearchParams()
  const email = dataparams.get("email");

  const router = useRouter()


  // No email in the URL? Go back to the reset page
  useEffect(() => {
    if (email) {
      return
    } else {
      router.replace('/forgot-password')
    }
  }, [])


  return (
    <form className="grid min-h-screen w-full grid-cols-1 bg-white font-mono md:grid-cols-2">

      {/* Left panel */}
      <LeftContent />


      {/* Right panel */}
      <div className="flex min-h-screen w-full items-center justify-center bg-white px-8 font-mono">
        <div className="w-full max-w-[280px]">

          {/* Back button */}
          <button
            type="button"
            onClick={() => router.back()}
            className="mb-10 flex h-8 w-8 items-center justify-center border border-slate-200 text-slate-900"
          >
            ←
          </button>


          {/* Title */}
          <h2 className="mb-4 font-sans text-xl font-bold text-slate-900">
            Password Reset Sent
          </h2>


          {/* Messages */}
          <p className="mb-4 text-[11px] text-slate-900">
            We have sent a password reset link to:{email}
            <span className="text-blue-600">{ }</span>.
          </p>

          <p className="mb-4 text-[11px] text-slate-900">
            Please check your inbox and follow the instructions to reset your password.
          </p>

          <p className="mb-12 text-[9px] text-slate-500">
            If you don&apos;t see the email within a few minutes, check your spam or junk folder.
          </p>


          {/* Sign up link */}
          <p className="text-[10px] text-slate-500">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-blue-600">
              Create yours
            </Link>
          </p>

        </div>
      </div>

    </form>
  )
}


// Page: Suspense is required around useSearchParams
export default function Page() {
  return (
    <Suspense fallback={null}>
      <ResetLinkSentContent />
    </Suspense>
  )
}
