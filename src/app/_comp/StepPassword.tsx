"use client";
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react'
import { useForm } from 'react-hook-form';
import { z } from "zod";
import { RegsData } from '../actions/stepOneEmailVer';
import LeftContent from './leftContent';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
type State = {
  username: string;
  firstName: string;
  lastName: string;
  phone: string;
};
type Props = {
  state: State;
  email: string;
  gonext: (step: number) => void;
  setBackMessage: React.Dispatch<React.SetStateAction<string>>;
};
type PasswordData = {
  password: string;
  confirmPassword: string;
};
export default function StepPassword({ state, email, gonext, setBackMessage }: Props) {
  // console.log("state" , state);
  const router = useRouter()
  const registerSchema = z.object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-z]/, "Password must include at least one lowercase letter")
      .regex(/[A-Z]/, "Password must include at least one uppercase letter"),
    confirmPassword: z
      .string()
      .min(8, "Please confirm your password"),
  }).refine((val) => val.password === val.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<PasswordData>({
  resolver: zodResolver(registerSchema),
  defaultValues: {
    password: "",
    confirmPassword: "",
  },
});


  async function handelonSubmit(data: PasswordData) {
    const payload = {
      ...state,
      email,
      password: data.password,
      confirmPassword: data.confirmPassword,
    };
    console.log("STEP4 payload → email:", payload.email, "| username:", payload.username);
    mutate(payload)



  }




  const { mutate } = useMutation({
    mutationFn: RegsData,
    onSuccess: ((scu) => {
      console.log(scu);
      router.push('/login')
    }),
    onError: ((Er) => {
      console.log(Er.message);
      setBackMessage(Er.message)
      gonext(0)

    })
  })

  return (
    <form onSubmit={handleSubmit(handelonSubmit)} className="grid min-h-screen w-full grid-cols-1 bg-white font-mono md:grid-cols-2">
      {/* Left panel */}
      <LeftContent />

      {/* Right panel */}
      <div className="flex items-center justify-center bg-white px-8 py-10">

        <div className="w-full max-w-sm">
          {/* Steps indicator */}
          <div className="mb-5 flex items-center gap-1.5">
            <span className="h-2 w-2 rotate-45 bg-blue-600" />
            <span className="h-px flex-1 bg-blue-600" />
            <span className="h-2 w-2 rotate-45 bg-blue-600" />
            <span className="h-px flex-1  bg-blue-600" />
            <span className="h-2.5 w-2.5 rotate-45 bg-blue-600 " />
            <span className="flex-1 border-t  border-blue-600" />
            <span className="h-2.5 w-2.5 rotate-45 block bg-blue-600 shadow-[0_0_8px_2px_rgba(37,99,235,0.45)]" />
          </div>

          <h2 className="mb-3 font-sans text-xl font-inter font-bold text-slate-900">Create Account</h2>
          <h3 className="mb-5 font-sans text-xl font-inter font-bold text-blue-600">Create a strong password</h3>

          <div className="space-y-4">
            <div >
              <div className='mb-5'>
                <label className="mb-1.5   block text-[11px] text-slate-900">
                  password<span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  placeholder="password"
                  {...register("password")}
                  className="w-full border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-[10px] text-slate-700 placeholder-slate-400 outline-none"
                />
                {errors.password && (
                  <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5  block text-[11px] text-slate-900">
                  confirmPassword<span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  placeholder="Abdullah"
                  {...register("confirmPassword")}
                  className="w-full border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-[10px] text-slate-700 placeholder-slate-400 outline-none"
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-500">{errors.confirmPassword?.message}</p>
                )}
              </div>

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
