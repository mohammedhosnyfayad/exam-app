"use client"
import React, { useState } from 'react'
import Link from "next/link";
import {
  UserRound,
  ChevronLeft,
  CircleUserRound,
  Lock,
  LogOut,
  EyeOff,
} from "lucide-react";
import Contentsidbar from '@/app/Sidebar/content';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { passwordchangefucn } from '@/app/actions/stepOneEmailVer';
import { PasswordData } from '../../typs';
export default function Page() {
  const {register , handleSubmit} = useForm<PasswordData>({
      defaultValues:{
  currentPassword: "",
  newPassword: "",
  confirmPassword: ""

      }
  })
  function hadnechangepassword(alldata:PasswordData){
    mutate(alldata)
  }


      const {mutate} = useMutation({
      mutationFn:passwordchangefucn,
      onSuccess:((suc)=>{
        console.log(suc);
      }),
      onError:((er)=>{
        console.log(er);
        
      })
    })


  return (
        <div className="flex min-h-screen items-start bg-gray-50 font-mono">
      {/* Sidebar */}
           <Contentsidbar/>

      {/* Main */}
      <main className="flex h-screen flex-1 flex-col">
        <div className="bg-white px-6 py-3.5 text-sm text-gray-400">Account</div>

        <div className="flex flex-1 flex-col gap-6 p-6">
          {/* Header */}
          <div className="flex gap-2.5">
            <button type="button" className="flex w-[42px] items-center justify-center border border-blue-600 bg-white text-blue-600">
              <ChevronLeft className="size-5" />
            </button>
            <header className="flex flex-1 items-center gap-4 bg-blue-600 p-4 text-white">
              <UserRound className="size-11" strokeWidth={1.5} />
              <h1 className="font-sans text-[32px] font-semibold">Account Settings</h1>
            </header>
          </div>

          {/* Content */}
          <div className="flex flex-1 gap-6">
            {/* Settings menu */}
            <div className="flex w-[280px] shrink-0 flex-col justify-between bg-white p-6">
              <div className="flex flex-col gap-2.5">
                <Link href="/user/settings/profile" className="flex items-center gap-2.5 px-4 py-3 text-gray-500 hover:bg-blue-50">
                  <CircleUserRound className="size-6" strokeWidth={1.5} />
                  Profile
                </Link>
             <Link href="/user/settings/passwordchange" className="flex items-center gap-2.5 bg-blue-50 px-4 py-3 text-blue-600">
  <Lock className="size-6" strokeWidth={1.5} />
  Change Password
</Link>
                <Link href="/user/examhistory/components " className="flex items-center gap-2.5 px-4 py-3 text-gray-500 hover:bg-blue-50">
                  <Lock className="size-6" strokeWidth={1.5} />
                  Exam History
                </Link>

              </div>

              <button type="button" className="flex items-center gap-2.5 bg-red-50 px-4 py-3 text-red-600">
                <LogOut className="size-6 rotate-180" strokeWidth={1.5} />
                Logout
              </button>
            </div>

            {/* Change password form */}
            <div className="flex-1 bg-white p-6">
<form onSubmit={handleSubmit(hadnechangepassword)} className="flex flex-col gap-4">
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-800">Current Password</label>
    <div className="relative">
      <input
        {...register("currentPassword")}
        type="password"
        placeholder="********"
        className="w-full border border-gray-200 px-3 py-3 pr-10 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:border-blue-600"
      />
      <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
        <EyeOff className="size-4" />
      </button>
    </div>
  </div>

  <hr className="my-2 border-gray-200" />

  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-800">New Password</label>
    <div className="relative">
      <input
        {...register("newPassword")}
        type="password"
        placeholder="********"
        className="w-full border border-gray-200 px-3 py-3 pr-10 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:border-blue-600"
      />
      <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
        <EyeOff className="size-4" />
      </button>
    </div>
  </div>

  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-800">Confirm New Password</label>
    <div className="relative">
      <input
        {...register("confirmPassword")}
        type="password"
        placeholder="********"
        className="w-full border border-gray-200 px-3 py-3 pr-10 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:border-blue-600"
      />
      <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
        <EyeOff className="size-4" />
      </button>
    </div>
  </div>
  <button type="submit" className="mt-6 w-full bg-blue-600 py-3 text-sm text-white">
    Update Password
  </button>

</form>         
   </div>
          </div>
        </div>
      </main>
    </div>
  )
}
