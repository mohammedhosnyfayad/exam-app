import React from 'react'
import DiplomasPagination from './DiplomasPagination'
import Link from "next/link";
type DiplomasHeaderProps = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
  page: number;
  totalPages: number;
};
export default function DiplomasHeader({setPage , page , totalPages}:DiplomasHeaderProps) {
  return (

    <>
        <div className="border-b border-gray-200 bg-white px-5 py-3 text-[10px] text-gray-400">
          Diplomas
        </div>

                <div className="flex items-center justify-between px-3 py-3">
          <div className="flex items-center gap-3 text-[11px] text-gray-600">
           
      <DiplomasPagination totalPages={totalPages} page={page} setPage={setPage}/>
          </div>
<Link href="/admin/creatediplomas" className="bg-green-500 px-5 py-2.5 text-[11px] font-medium text-white hover:bg-green-600">
  + Add New Diploma
</Link>        
</div>
</>

  )
}
