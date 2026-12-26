"use client"
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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
import Contentsidbar from "@/app/Sidebar/content";
import { useForm } from "react-hook-form";
import { UpdateProfile } from "@/app/actions/stepOneEmailVer";
import { useState } from "react";
import ChangeEmailModal from "@/app/ChangeEmailModal/ChangeEmailModalDes";
import VerifyOtpModal from "@/app/VerifyOtpModal/VerifyOtpModal";
import { ProfileFormData } from "@/app/user/typs";
import AsideBar from "@/app/features/diploma/components/admin/AsideBar";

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

export type ProfileResponse = {
  status: boolean;
  payload: {
    user: User;
  };
};
export default function AccountSettingsPage() {

const [ischgnae , setischange] = useState(false)
const [step, setStep] = useState<null | "email" | "otp">(null);
const [email , setemail] = useState("")
 const {data}  =  useQuery<ProfileResponse>({
    queryKey:[`Profile`],
    queryFn:(async ()  =>{
        const response = await fetch('/api/getdatauser')
        if(!response.ok){
           throw new Error("faild")
        }
        return await response.json()
    })
    })
    console.log("data Profile" , data?.payload.user.lastName);
    

  const {register ,handleSubmit} = useForm({
  values: {
    firstName: data?.payload.user.firstName ?? "",
    lastName: data?.payload.user.lastName ?? "",
    phone: data?.payload.user.phone ?? "",
  },
  })

function handelupdate(data:ProfileFormData){
    mutate(data)
}

const {mutate} =  useMutation({
    mutationFn: UpdateProfile,
    onSuccess:((suc)=>{
      console.log("suc" , suc);
    }),
    onError:((er)=>{
      console.log("er" , er);
      
    })
      
    })


      function valuechange(){
        setischange(true)
      }

  return (
    <div className="flex min-h-screen items-start bg-gray-50 font-mono">
      {/* Sidebar */}
           <AsideBar/>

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
                <Link href="/admin/userinfo/settings/profile" className="flex items-center gap-2.5 bg-blue-50 px-4 py-3 text-blue-600">
                  <CircleUserRound className="size-6" strokeWidth={1.5} />
                  Profile
                </Link>
                <Link href="/admin/userinfo/settings/passwordchange" className="flex items-center gap-2.5 px-4 py-3 text-gray-500 hover:bg-blue-50">
                  <Lock className="size-6" strokeWidth={1.5} />
                  Change Password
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
        <input {...register("firstName")} type="text" className="border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none focus:border-blue-600" />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-800">Last name</label>
        <input {...register("lastName")} type="text" className="border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none focus:border-blue-600" />
      </div>
    </div>

    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-800">Username</label>
      <input  type="text" value={data?.payload.user.username ?? ""} disabled className="border border-gray-200 bg-gray-100 px-3 py-3 text-sm text-gray-500" />
    </div>

    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-800">Email</label>
        <button onClick={()=>{
          setStep("email")
        }} type="button" className="flex items-center gap-1 text-sm text-blue-600">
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
      <button type="button" className="bg-red-50 py-3 text-sm text-red-600">
        Delete My Account
      </button>
      <button type="submit"  className="bg-blue-600 py-3 text-sm text-white disabled:opacity-60">
        Save Changes
      </button>
    </div>
  </form>
</div>          </div>
        </div>
      </main>
     {/* {open  &&  <ChangeEmailModal isopen={isopen} setisopen={setisopen} setopen={setopen}/>} */}
     {step === "email" && <ChangeEmailModal email={setemail} setStep={setStep} />}
{step === "otp" && <VerifyOtpModal email={email} setStep={setStep} />}
    </div>
  );
}