"use client"
import useDiplomaDetails from "@/app/features/diploma/getDiplomaDetails/hooks/useGetDiploma";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {  useDiplomaActionsDelete } from "../../DiplomaActions/DiplomaDelete/hooks/hooks";
import { useQueryClient } from "@tanstack/react-query";
type Props = {
  id: string;
 
};

export default function ViewDiploma({id}:Props) {
const router = useRouter();
    const data = useDiplomaDetails({id})
    console.log("data" ,data.data?.payload.diploma.immutable);
          const {mutateAsync , isPending , variables } = useDiplomaActionsDelete()

  return (
    <div className="flex min-h-screen bg-gray-100 font-mono text-gray-800">
      {/* Sidebar */}
      <aside className="flex w-[189px] shrink-0 flex-col bg-[#1c2333] text-gray-300">
        <div className="px-5 pt-5">
          <h1 className="text-3xl font-extrabold tracking-wide text-white">ELEVATE</h1>
          <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-white">
            <span className="flex size-5 items-center justify-center rounded-sm border border-white text-[9px]">{"</>"}</span>
            Exam App
          </div>
        </div>

        <nav className="mt-10 flex flex-col gap-3 px-5 text-xs">
          <a className="flex items-center gap-3 border border-gray-500 bg-[#2d3648] px-3 py-3 text-white">
            <span>🎓</span> Diplomas
          </a>
          <a className="flex items-center gap-3 px-3 py-3">
            <span>📖</span> Exams
          </a>
          <a className="flex items-center gap-3 px-3 py-3">
            <span>👤</span> Account Settings
          </a>
          <a className="flex items-center gap-3 px-3 py-3">
            <span>☰</span> Audit Log
          </a>
        </nav>

        <div className="mt-auto flex items-center gap-2.5 px-5 pb-5">
          <img src="/avatar.png" alt="" className="size-8 object-cover" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-[11px] font-semibold text-white">Firstname</p>
            <p className="truncate text-[9px] text-gray-400">user-email@example.com</p>
          </div>
          <span className="text-gray-400">⋮</span>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-gray-200 bg-white px-4 py-2.5 text-[10px] text-gray-400">
          Diplomas / <span className="text-blue-600">{data.data?.payload.diploma.title}</span>
        </div>

        {/* Title + actions */}
        <div className="flex items-center justify-between bg-white px-4 py-3">
          <h2 className="text-xs font-semibold text-gray-900">{data.data?.payload.diploma.title}</h2>
          <div className="flex items-center gap-2">
            {data.data?.payload.diploma.immutable &&             <button className="flex items-center gap-1.5 bg-gray-200 px-4 py-2 text-[10px] text-gray-600">
              <span>⊘</span> Immutable
            </button>
}
<Link
  href={data.data?.payload.diploma.immutable ? "#" : `/admin/editediplomas/${id}`}
  aria-disabled={data.data?.payload.diploma.immutable}
  onClick={(e) => {
    if (data.data?.payload.diploma.immutable) e.preventDefault();
  }}
  className={`flex items-center gap-1.5 px-4 py-2 text-[10px] text-white ${
    data.data?.payload.diploma.immutable
      ? "cursor-not-allowed bg-gray-400"
      : "bg-blue-600 hover:bg-blue-700"
  }`}
>
  <span>✎</span> Edit
</Link>

<button
  onClick={async () => {
    try {
 await mutateAsync(id);
    router.push(`/admin/getdiplomas`)
    
    } catch (error) {
      console.error("Delete Error:", error);
    }
  }}
  disabled={data.data?.payload.diploma.immutable || isPending}
  className="flex items-center gap-1.5 bg-red-600 px-4 py-2 text-[10px] text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-400"
>
  Delete
</button>

          </div>
        </div>

        {/* Details card */}
        <section className="m-3 bg-white p-2.5">
          <p className="text-[9px] text-gray-400">Image</p>
          <img
            src={data.data?.payload.diploma.image}
            alt="AI & ML Development"
            className="mt-1 size-[155px] object-cover"
          />

          <p className="mt-3 text-[9px] text-gray-400">Title</p>
          <p className="mt-0.5 text-[10px] text-gray-900">{data.data?.payload.diploma.title}</p>

          <p className="mt-3 text-[9px] text-gray-400">Description</p>
          <p className="mt-0.5 text-[10px] leading-[14px] text-gray-800">
            {data.data?.payload.diploma.description}.
          </p>
        </section>
      </main>
    </div>
  );
}