"use client"
import AsideBar from "@/app/features/diploma/components/admin/AsideBar";
import DiplomasFilters from "@/app/features/diploma/components/admin/DisplayDiplomas/components/DiplomasFilters";
import DiplomasHeader from "@/app/features/diploma/components/admin/DisplayDiplomas/components/DiplomasHeader";
import DiplomasTable from "@/app/features/diploma/components/admin/DisplayDiplomas/components/DiplomasTable";
import useDiplomas from "@/app/features/diploma/hooks/useDiplomas";
import { useState } from "react";

export default function GetAdminDiplomas() {
    const [page, setPage] = useState(1);
    const useDiplomasHook = useDiplomas(page, 6)
    console.log("useDiplomasHook" ,useDiplomasHook.data?.payload.metadata.totalPages);
    const totalPages : number  = useDiplomasHook.data?.payload.metadata.totalPages ?? 1
    

     
  return (
    <div className="flex min-h-screen bg-[#f3f4f6] font-mono text-xs text-gray-700">
      {/* Sidebar */}
<AsideBar/>
      {/* Main */}
      <main className="flex-1">
        {/* Top bar */}
<DiplomasHeader totalPages={totalPages} page={page} setPage={setPage}/>
        <div className="p-3">
          {/* Search & Filters */}
<DiplomasFilters/>
          {/* Table */}
       
<section className="mt-3 overflow-x-auto">
 <DiplomasTable   useDiplomasHook={useDiplomasHook}/>
</section>

        </div>
      </main>
    </div>
  );
}