import React from 'react'
type DiplomasHeaderProps = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
  page: number;
  totalPages: number;
};
export default function DiplomasPagination({setPage , page , totalPages}:DiplomasHeaderProps) {

  return (
                <div className="flex items-center gap-3 text-[11px]">
              <span>1 - {page} of {totalPages}</span>
              <div className="flex items-center border border-gray-200">
                <button onClick={()=>{
                  if(page > 1){
                    setPage(page - 1)
                  }
                }} className="border-r border-gray-200 bg-gray-100 px-2 py-1.5">‹</button>
                <span className="px-4 py-1.5 text-gray-400">Page {page} of {totalPages}</span>
                <button onClick={()=>{
                  if(page < totalPages){
                    setPage(page + 1)
                  }
                }} className="border-l border-gray-200 px-2 py-1.5">›</button>
              </div>
            </div>

  )
}
