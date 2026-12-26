
"use client";

import LeftContent from '@/app/_comp/leftContent';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
type LoginData = {
  username: string;
  password: string;
};

export default function Login() {
const go =  useRouter()



const LoginSchema = z.object({
  username: z.string().min(1, "Username is required"),

  password: z.string().min(1, "Password is required"),
});

type LoginData = z.infer<typeof LoginSchema>;

  const { register, handleSubmit , formState: { errors }  } = useForm<LoginData>({
    defaultValues:{
      username:"",
      password:""
    },
    resolver:zodResolver(LoginSchema)
  });

  const [msgError , setmsgError] = useState("")
async  function HandleLogin(data: LoginData) {
  const   islogin = await   signIn(`credentials` , {...data,redirect:false})
  console.log(islogin);
  
  if(islogin?.ok){
      go.push('/diplomas')
  } else {
    setmsgError("Username or password is incorrect.")
  }
  
  }

  return (
    <form
      onSubmit={handleSubmit(HandleLogin)}
      className="grid min-h-screen w-full grid-cols-1 bg-white font-mono md:grid-cols-2"
    >

      {/* Left panel */}
      <LeftContent />

      {/* Right panel */}
      <div className="flex items-center justify-center bg-white px-8 py-10">
        <div className="w-full max-w-sm">


          <h2 className="mb-3 font-sans text-xl font-bold text-slate-900">
            Welcome Back
          </h2>

          <h3 className="mb-5 font-sans text-xl font-bold text-blue-600">
            Login to your account
          </h3>

          <div className="space-y-4">

            {/* Username */}
            <div>
              <label className="mb-1.5 block text-[11px] text-slate-900">
                Username<span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                placeholder="Enter your username"
                {...register("username")}
                className="w-full border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-[10px] text-slate-700 placeholder-slate-400 outline-none"
              />
            </div>
            {errors.username && (
  <p className="mt-2 text-xs text-red-500">
    {errors.username.message}
  </p>
)}

            {/* Password */}
            <div>
              <label className="mb-1.5 block text-[11px] text-slate-900">
                Password<span className="text-red-500">*</span>
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                {...register("password")}
                className="w-full border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-[10px] text-slate-700 placeholder-slate-400 outline-none"
              />
            </div>
{errors.password && (
  <p className="mt-2 text-xs text-red-500">
    {errors.password.message}
  </p>
)}
 <Link className='text-right text-blue-600 text-[14px]  block ' href="/PasswordReset">Forgot your password?</Link>
          </div>
   {msgError && (
  <p className="mt-2 text-center text-xs font-medium text-red-500">
    {msgError}
  </p>
)}
          <button
            type="submit"
            className="mt-10 w-full border border-blue-400 bg-blue-50 py-2.5 text-[10px] text-slate-900"
          >
            Login &nbsp;›
          </button>

        </div>
      </div>
    </form>
  );
}
