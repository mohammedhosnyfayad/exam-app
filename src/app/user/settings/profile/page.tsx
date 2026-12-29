"use client"
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import {
  FolderCode,
  GraduationCap,
  UserRound,
  EllipsisVertical,
  ChevronLeft,
  CircleUserRound,
  Lock,
  LogOut,
  PenLine,
  ChevronsUpDown,
} from "lucide-react";
import { useRouter } from "next/navigation";

import Contentsidbar from "@/app/Sidebar/content";
import { useForm } from "react-hook-form";
import { UpdateProfile } from "@/app/actions/stepOneEmailVer";
import { useState } from "react";
import ChangeEmailModal from "@/app/ChangeEmailModal/ChangeEmailModalDes";
import VerifyOtpModal from "@/app/VerifyOtpModal/VerifyOtpModal";
import { ProfileFormData } from "../../typs";
import { useDeleteAccount } from "../delete-account/useDeleteaccount";

export type User = {
  id: string;
  username: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  profilePhoto: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  role: "USER" | "ADMIN";
  createdAt: string;
  updatedAt: string;
};
const ProfileSchema = z.object({
  firstName: z.string().trim().min(2, "First name must be at least 2 letters"),
  lastName: z.string().trim().min(2, "Last name must be at least 2 letters"),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
});

export type ProfileResponse = {
  status: boolean;
  payload: {
    user: User;
  };
};
export default function AccountSettingsPage() {
const [open , setopen] = useState(false)
const [ischgnae , setischange] = useState(false)
const {mutateAsync} = useDeleteAccount()
const [step, setStep] = useState<null | "email" | "otp">(null);
const [email , setemail] = useState("")
const router = useRouter();
 const {data , isLoading}  =  useQuery<ProfileResponse>({
    queryKey:[`Profile`],
    queryFn:(async ()  =>{
        const response = await fetch('/api/getdatauser')
        if(!response.ok){
           throw new Error("faild")
        }
        return await response.json()
    })
    })
    


const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof ProfileSchema>>({
  resolver: zodResolver(ProfileSchema),
});

function handelupdate(data:ProfileFormData){
    mutate(data)
}

const { mutate, error, isPending } = useMutation({
  mutationFn: UpdateProfile,
  onSuccess: () => {
    window.location.reload();
  },
})


      function valuechange(){
        setischange(true)
      }

    if (isLoading) {
    return (
      <div className="flex min-h-screen items-start bg-gray-50 font-mono">
        <Contentsidbar />
        <div className="flex h-screen flex-1 items-center justify-center">
          <div className="size-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-start bg-gray-50 font-mono">
      {/* Sidebar */}
      <Contentsidbar />

      {/* Main */}
      <main className="flex h-screen flex-1 flex-col">
        <div className="bg-white px-6 py-3.5 text-sm text-gray-400">Account</div>

        <div className="flex flex-1 flex-col gap-6 p-6">
          {/* Header */}
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={function () {
                router.back();
              }}
              className="flex w-[42px] items-center justify-center border border-blue-600 bg-white text-blue-600"
            >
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
                <Link href="/user/settings/profile" className="flex items-center gap-2.5 bg-blue-50 px-4 py-3 text-blue-600">
                  <CircleUserRound className="size-6" strokeWidth={1.5} />
                  Profile
                </Link>
                <Link href="/user/settings/passwordchange" className="flex items-center gap-2.5 px-4 py-3 text-gray-500 hover:bg-blue-50">
                  <Lock className="size-6" strokeWidth={1.5} />
                  Change Password
                </Link>
                <Link href="/user/examhistory/components" className="flex items-center gap-2.5 px-4 py-3 text-gray-500 hover:bg-blue-50">
                  <Lock className="size-6" strokeWidth={1.5} />
                  Exam History
                </Link>
              </div>

              <button type="button" className="flex items-center gap-2.5 bg-red-50 px-4 py-3 text-red-600">
                <LogOut className="size-6 rotate-180" strokeWidth={1.5} />
                Logout
              </button>
            </div>

            {/* Profile form */}
            <div className="flex-1 bg-white p-6">
              <form onSubmit={handleSubmit(handelupdate)} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-800">First name</label>
                    <input {...register("firstName")}   defaultValue={data?.payload.user.firstName ?? ""} type="text" className="border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none focus:border-blue-600" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-800">Last name</label>
                    <input {...register("lastName")} defaultValue={data?.payload.user.lastName ?? ""} type="text" className="border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none focus:border-blue-600" />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-800">Username</label>
                  <input type="text" value={data?.payload.user.username ?? ""} disabled className="border border-gray-200 bg-gray-100 px-3 py-3 text-sm text-gray-500" />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-800">Email</label>
                    <button
                      onClick={() => {
                        setStep("email");
                      }}
                      type="button"
                      className="flex items-center gap-1 text-sm text-blue-600"
                    >
                      <PenLine className="size-4" />
                      Change
                    </button>
                  </div>
                  <input type="email" value={data?.payload.user.email ?? ""} readOnly className="border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none" />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-800">Phone</label>
                  <div className="flex items-center gap-2 border border-gray-200 px-3 py-3 text-sm text-gray-800 focus-within:border-blue-600">
                    <div className="flex h-3.5 w-5 flex-col">
                      <span className="flex-1 bg-red-600" />
                      <span className="flex-1 bg-white" />
                      <span className="flex-1 bg-black" />
                    </div>
                    <span>EG(+20)</span>
                    <ChevronsUpDown className="size-3.5 text-gray-500" />
                    <input {...register("phone")} type="tel" className="flex-1 outline-none" />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5">

<button
  onClick={() => setopen(true)}
  type="button"
  className="flex items-center justify-center gap-2 bg-red-50 py-3 text-sm text-red-600"
>
  
  Delete My Account
</button>        





          <button type="submit" className="bg-blue-600 py-3 text-sm text-white disabled:opacity-60">
                    Save Changes
                  </button>
                </div>
{open === true && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
    <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">

      <button onClick={() => setopen(false)}
        type="button"
        className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
      >
        <X size={20} />
      </button>

      <h2 className="mb-6 text-center text-xl font-bold text-gray-800">
        Choose an Option
      </h2>

      <div className="flex flex-col gap-3">
  <button
  onClick={async () => {
    const result = await mutateAsync();
    console.log(result);
  }}
  disabled={isPending}
  className="w-full bg-red-500 py-3 font-semibold text-white hover:bg-red-400 disabled:opacity-50"
>
  {isPending ? "Deleting..." : "Delete Account"}
</button>

        <button onClick={() => setopen(false)} className="w-full rounded-xl border border-gray-300 py-3 font-semibold text-gray-700 hover:bg-gray-100">
          Cancel
        </button>
      </div>

    </div>
  </div>
)}              </form>
            </div>
          </div>
        </div>
      </main>

      {step === "email" && <ChangeEmailModal email={setemail} setStep={setStep} />}
      {step === "otp" && <VerifyOtpModal email={email} setStep={setStep} />}
    </div>
  );
}