"use client"
import Contentsidbar from "@/app/Sidebar/content";
import useDiplomas from "../hooks/useDiplomas";
import DiplomaCard from "./DiplomaCard"
import { ChevronDown, GraduationCap } from "lucide-react";
import { useState } from "react";

export default function DiplomasView() {
    const [page , setpage] = useState(1)
      const {data:info , isLoading} = useDiplomas(page,6);
      const totalPage : number | undefined | null = info?.payload?.metadata?.totalPages ?? 3
    // console.log("datapage" , data.data.payload.metadata.totalPages);
    console.log(totalPage);
    
    
  return (
<div className="flex min-h-screen">
  <Contentsidbar />

  <main className="min-w-0 flex-1 p-6">
    <div className="flex w-full items-center gap-4 bg-blue-600 p-4 text-white">
      <GraduationCap className="size-8" strokeWidth={1.5} />
      <h1 className="text-2xl font-semibold">Diplomas</h1>
    </div>

<section className="mt-6 grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-3">
  {isLoading ? (
    <div className="col-span-full flex h-[448px] w-full flex-col items-center justify-center gap-3">
      <div className="size-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      <p className="text-sm font-medium text-blue-600">Loading...</p>
    </div>
  ) : (
    info?.payload?.data?.map((card) => (
      <DiplomaCard key={card.id} card={card} />
    ))
  )}
</section>
    <div className="flex flex-col items-center gap-2 py-4 text-gray-600">
        
        {page > 1 && <>
         <p onClick={()=>{
        setpage(page - 1)
      }} className="font-mono text-base">Scroll to view previous</p>
      <ChevronDown className="size-[18px] hidden text-gray-400" strokeWidth={1.5} />  
        
        </>}


            {page < totalPage && <>
              <p onClick={()=>{
        setpage(page + 1)
      }} className="font-mono text-base">Scroll to view more</p>
      <ChevronDown className="size-[18px] hidden text-gray-400" strokeWidth={1.5} />  
      </>  
}
    </div>
  </main>
</div>
        
  )
}
