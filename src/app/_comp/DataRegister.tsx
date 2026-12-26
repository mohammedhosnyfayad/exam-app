import { zodResolver } from '@hookform/resolvers/zod';
import React, { useReducer } from 'react'
import { useForm } from 'react-hook-form';

import { z } from "zod";
import LeftContent from './leftContent';
type DataRegisterProps = {
  dispatch: React.Dispatch<any>;
  gonext: () => void;
};

export type RegisterData = {
  firstName: string;
  lastName: string;
  username: string;
  phone: string;
};
export default function DataRegister({ dispatch, gonext }: DataRegisterProps) {
  console.log(dispatch);


  const registerSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters"),

    firstName: z.string().min(2, "First name is required"),

    lastName: z.string().min(2, "Last name is required"),

    phone: z.string().min(10, "Invalid phone number"),
  });

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      phone: "",
    },
    resolver: zodResolver(registerSchema)
  });

  function onSubmitdata(data: RegisterData) {
    dispatch({
      type: "UPDATE_USER_DATA",
      data: data,
    });
    console.log(data);
    gonext()
    console.log("STEP3 details:", data);
  }


  return (
    <form onSubmit={handleSubmit(onSubmitdata)} className="grid min-h-screen w-full grid-cols-1 bg-white font-mono md:grid-cols-[1fr_1fr]">
      {/* Left panel */}
      <div className="hidden md:flex [&>div]:!w-full">
        <LeftContent />
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center bg-white px-8 py-10">
        <div className="w-full max-w-sm">
          {/* Steps indicator */}
          <div className="mb-5 flex items-center gap-1.5">
            <span className="h-2 w-2 rotate-45 bg-blue-600" />
            <span className="h-px flex-1 bg-blue-600" />
            <span className="h-2 w-2 rotate-45 bg-blue-600" />
            <span className="h-px flex-1 bg-blue-600" />
            <span className="h-2.5 w-2.5 rotate-45 bg-blue-600 shadow-[0_0_8px_2px_rgba(37,99,235,0.45)]" />
            <span className="flex-1 border-t border-dotted border-blue-400" />
            <span className="h-2 w-2 rotate-45 border border-blue-600 bg-white" />
          </div>

          <h2 className="mb-3 font-sans text-xl font-bold text-slate-900 font-inter">Create Account</h2>
          <h3 className="mb-5 font-sans text-base font-bold text-blue-600 font-inter">Tell us more about you</h3>

          <div className="space-y-4">
            {/* First / Last name */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1.5 block text-[11px] text-slate-900">
                  First name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Ahmed"
                  {...register("firstName", { required: "First name is required" })}
                  className="w-full border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-[10px] text-slate-700 placeholder-slate-400 outline-none"
                />
                {errors.firstName && <p className="mt-1 text-xs text-red-500">{errors.firstName.message}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] text-slate-900">
                  Last name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Abdullah"
                  {...register("lastName", { required: "Last name is required" })}
                  className="w-full border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-[10px] text-slate-700 placeholder-slate-400 outline-none"
                />
                {errors.lastName && <p className="mt-1 text-xs text-red-500">{errors.lastName.message}</p>}
              </div>
            </div>

            {/* Username */}
            <div>
              <label className="mb-1.5 block text-[11px] text-slate-900">
                Username<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="user123"
                {...register("username", { required: "Username is required" })}
                className="w-full border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-[10px] text-slate-700 placeholder-slate-400 outline-none"
              />
              {errors.username && <p className="mt-1 text-xs text-red-500">{errors.username.message}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="mb-1.5 block text-[11px] text-slate-900">Phone</label>
              <div className="flex items-center gap-1.5 border border-slate-200 bg-slate-50 px-2.5 py-2.5">
                <svg viewBox="0 0 24 16" className="h-3 w-5 shrink-0">
                  <rect width="24" height="5.33" fill="#ce1126" />
                  <rect y="5.33" width="24" height="5.33" fill="#ffffff" />
                  <rect y="10.66" width="24" height="5.34" fill="#000000" />
                  <circle cx="12" cy="8" r="1.4" fill="#c09300" />
                </svg>
                <span className="text-[10px] text-slate-900">EG(+20)</span>
                <svg viewBox="0 0 24 24" className="h-3 w-3 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />
                </svg>
                <input
                  type="tel"
                  placeholder="1012345678"
                  {...register("phone")}
                  className="ml-1 w-full bg-transparent text-[10px] text-slate-700 placeholder-slate-400 outline-none"
                />
              </div>
              {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
            </div>
          </div>

          <button
            type="submit"
            className="mt-10 w-full border border-blue-400 bg-blue-50 py-2.5 text-[10px] text-slate-900"
          >
            Next &nbsp;›
          </button>
        </div>
      </div>
    </form>

  )

}