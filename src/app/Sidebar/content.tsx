"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { signOut, useSession } from "next-auth/react";
import {
  FolderCode,
  GraduationCap,
  UserRound,
  EllipsisVertical,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import "next-auth";
import type { Role } from "@/app/permissions/roles";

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
  role: "USER" | "ADMIN" | "SUPER_ADMIN";
  createdAt: string;
  updatedAt: string;
};

declare module "next-auth" {
  interface Session {
    id: string;
    username: string;
    role: "USER" | "ADMIN" | "SUPER_ADMIN";
  }
}

export type ProfileResponse = {
  status: boolean;
  payload: {
    user: User;
  };
};

const linkBase = "flex items-center gap-2.5 border p-4";
const activeClass = "border-blue-600 bg-blue-100 text-blue-600";
const inactiveClass = "border-transparent text-gray-500 hover:bg-blue-100";

export default function Contentsidbar() {
  const pathname = usePathname();
  const [isOpen, setisOpen] = useState(false);
  const { data: session } = useSession();
  const role = session?.role as Role | undefined;

  const { data } = useQuery<ProfileResponse>({
    queryKey: ["Profile"],
    queryFn: async () => {
      const response = await fetch("/api/getdatauser");
      if (!response.ok) {
        throw new Error("failed");
      }
      return await response.json();
    },
  });

  const isDiplomas = pathname.startsWith("/diplomas") || pathname.startsWith("/getDiplomaDetails");
  const isSettings = pathname.startsWith("/user/settings");

  return (
    <aside className="sticky top-0 hidden h-screen shrink-0 flex-col justify-between overflow-y-auto bg-blue-50 p-4 font-geist-mono md:flex md:w-[240px] lg:w-[280px] lg:p-6 xl:w-[360px] xl:p-10">
      <div>
        <div className="mb-[60px] flex flex-col gap-3">
          <img src="/logo.png" alt="Logo" />
          <div className="flex items-center gap-2.5 text-blue-600">
            <FolderCode className="size-7 fill-blue-600 text-white" />
            <span className="text-xl font-semibold">Exam App</span>
          </div>
        </div>

        <nav className="flex flex-col gap-2.5">
          <Link href="/diplomas" className={`${linkBase} ${isDiplomas ? activeClass : inactiveClass}`}>
            <GraduationCap className="size-6" strokeWidth={1.5} />
            Diplomas
          </Link>
          <Link href="/user/settings/profile" className={`${linkBase} ${isSettings ? activeClass : inactiveClass}`}>
            <UserRound className="size-6" strokeWidth={1.5} />
            Account Settings
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <img src="/images/avatar.png" alt="Firstname" className="size-[54px] shrink-0 border border-blue-600 object-cover" />

        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-blue-600">{data?.payload?.user?.username}</p>
          <p className="truncate text-sm text-gray-500">{data?.payload?.user?.email}</p>
        </div>

        <div className="relative">
          <button onClick={() => setisOpen(!isOpen)} type="button" className="text-gray-500">
            <EllipsisVertical className="size-5" />
          </button>

          {isOpen && (
            <div className="absolute bottom-full right-0 z-[9999] mb-2 w-48 rounded-lg border border-gray-200 bg-white py-2 shadow-xl">
              <Link href="/user/settings/profile" className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-100">
                <UserRound size={18} />
                Account
              </Link>

              {(role === "ADMIN" || role === "SUPER_ADMIN") && (
                <Link href="/admin/getdiplomas" className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-100">
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>
              )}

              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}