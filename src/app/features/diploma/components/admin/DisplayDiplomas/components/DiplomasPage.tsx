"use client"
import AsideBar from "@/app/features/diploma/components/admin/AsideBar";
import DiplomasFilters from "@/app/features/diploma/components/admin/DisplayDiplomas/components/DiplomasFilters";
import DiplomasHeader from "@/app/features/diploma/components/admin/DisplayDiplomas/components/DiplomasHeader";
import DiplomasTable from "@/app/features/diploma/components/admin/DisplayDiplomas/components/DiplomasTable";
import useDiplomas from "@/app/features/diploma/hooks/useDiplomas";
import { useEffect, useState } from "react";

export default function GetAdminDiplomas() {
    const [page, setPage] = useState(1);
    // Controls the sorting field
const [sortBy, setSortBy] = useState<string | undefined>(undefined);

// Controls the sorting direction
const [sortOrder, setSortOrder] = useState<string | undefined>(undefined);

// Controls filtering diplomas by their immutability status (true / false / undefined)
const [immutable, setisImmutability] = useState<boolean | undefined>(false);

// Stores the current search input value
const [search, setSearch] = useState("");

// Stores the debounced search value used for API requests
const [debouncedSearch, setDebouncedSearch] = useState("");

    const useDiplomasHook = useDiplomas(page, 6,sortBy, sortOrder,immutable,debouncedSearch);
    const totalPages : number  = useDiplomasHook.data?.payload?.metadata?.totalPages ?? 1
    

// Debounce the search input to avoid excessive API calls
useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(search);
  }, 500);

  return () => clearTimeout(timer);
}, [search]);


     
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
<DiplomasFilters
  search={search}
  setSearch={setSearch}
  setisImmutability={setisImmutability}
/>          {/* Table */}
       
<section className="mt-3 overflow-x-auto">
 <DiplomasTable
 
  useDiplomasHook={useDiplomasHook}
  sortBy={sortBy}
  setSortBy={setSortBy}
  sortOrder={sortOrder}
  setSortOrder={setSortOrder}
/>
</section>

        </div>
      </main>
    </div>
  );
}