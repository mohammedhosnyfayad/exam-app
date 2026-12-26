"use client"
import AsideBar from "@/app/features/diploma/components/admin/AsideBar";
import DiplomasFilters from "@/app/features/diploma/components/admin/DisplayDiplomas/components/DiplomasFilters";
import DiplomasHeader from "@/app/features/diploma/components/admin/DisplayDiplomas/components/DiplomasHeader";
import DiplomasTable from "@/app/features/diploma/components/admin/DisplayDiplomas/components/DiplomasTable";
import useDiplomas from "@/app/features/diploma/hooks/useDiplomas";
import { useState } from "react";
import ExamFilters from "./ExamFilters";
import ExamHeader from "./ExamHeader";
import ExamTable from "./ExamTable";
import useExam from "@/app/features/exam/hooks/UseExam";
import useAllExams from "../Hooks/useExams";

export default function GetAdminExams() {
    const [page, setPage] = useState(1);
    const {data:useAllExamsResp , isLoading} = useAllExams(page, 10)
    console.log(useAllExamsResp);
    const totalPages : number =useAllExamsResp?.payload.metadata.totalPages ||3
    

     
  return (
    <div className="flex min-h-screen bg-[#f3f4f6] font-mono text-xs text-gray-700">
      {/* Sidebar */}
<AsideBar/>
      {/* Main */}
      <main className="flex-1">
        {/* Top bar */}
<ExamHeader totalPages={totalPages} page={page} setPage={setPage}/>
        <div className="p-3">
          {/* Search & Filters */}
<ExamFilters/>
          {/* Table */}
       
<section className="mt-3 overflow-x-auto">
 <ExamTable isLoading={isLoading} useAllExamsResp={useAllExamsResp} />
</section>

        </div>
      </main>
    </div>
  );
}