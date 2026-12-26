"use client";
import { BookOpenText, EllipsisVertical, FolderCode, GraduationCap, Logs, UserRound } from "lucide-react";
import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ProfileResponse } from "@/app/actions/typs";
import { useQuery } from "@tanstack/react-query";
const linkBase = "flex items-center gap-2.5 border p-4";
const activeClass = "border-gray-400 bg-gray-700 text-white";
const inactiveClass = "border-transparent text-gray-300";

export default function AsideBar() {

  return (
    <Suspense fallback={<AsideBarView pathname="" />}>
      <AsideBarWithPath />
    </Suspense>
  );
}
function AsideBarWithPath() {
  const pathname = usePathname();
  return <AsideBarView pathname={pathname} />;
}

function AsideBarView({ pathname }: { pathname: string }) {
  const isActive = (href: string) => pathname.startsWith(href);
  const [open, setOpen] = useState(false);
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
      console.log(data);
      
    return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="fixed right-2 top-2 z-30 bg-gray-800 p-2 text-white lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      {open && (
        <div onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-black/50 lg:hidden" />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-[280px] max-w-[85vw] shrink-0 flex-col justify-between overflow-y-auto bg-gray-800 p-6 text-white transition-all lg:visible lg:sticky lg:z-auto lg:w-[280px] lg:translate-x-0 xl:w-[360px] xl:p-10 ${
          open ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="absolute right-3 top-3 lg:hidden"
        >
          <X className="size-5" />
        </button>

        <div>
          <div className="mb-8 flex flex-col gap-3 xl:mb-[60px]">
            <img src="/logo.png" alt="Elevate" className="w-40 brightness-0 invert xl:w-48" />
            <div className="flex items-center gap-2.5">
              <FolderCode className="size-7" strokeWidth={1.5} />
              <span className="text-xl font-semibold">Exam App</span>
            </div>
          </div>

          <nav onClick={() => setOpen(false)} className="flex flex-col gap-2.5">
            <Link
              href="/admin/getdiplomas"
              className={`${linkBase} ${
                isActive("/admin/getdiplomas") || isActive("/admin/diplomas") ? activeClass : inactiveClass
              }`}
            >
              <GraduationCap className="size-6" strokeWidth={1.5} />
              Diplomas
            </Link>

            <Link
              href="/admin/getExam"
              className={`${linkBase} ${
                isActive("/admin/getExam") || isActive("/admin/Examdetails") ? activeClass : inactiveClass
              }`}
            >
              <BookOpenText className="size-6" strokeWidth={1.5} />
              Exams
            </Link>

            <Link
              href="/admin/userinfo/settings/profile"
              className={`${linkBase} ${isActive("/admin/account-settings") ? activeClass : inactiveClass}`}
            >
              <UserRound className="size-6" strokeWidth={1.5} />
              Account Settings
            </Link>
          </nav>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <img src="/images/avatar.png" alt="Firstname" className="size-[54px] shrink-0 border border-gray-400 object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{data?.payload.user.firstName}</p>
            <p className="truncate text-sm text-gray-400">{data?.payload.user.email}</p>
          </div>
          <button type="button">
            <EllipsisVertical className="size-5" />
          </button>
        </div>
      </aside>
    </>
  )}