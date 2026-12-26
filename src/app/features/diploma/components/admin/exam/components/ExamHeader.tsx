import React from 'react'
import DiplomasPagination from './ExamPagination'
import Link from "next/link";
import ExamPagination from './ExamPagination';
type ExamHeaderProps = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
  page: number;
  totalPages: number;
};
export default function ExamHeader({setPage , page ,totalPages}:ExamHeaderProps) {
return (
  <>
    <div className="border-b border-gray-200 bg-white px-4 py-3 text-[10px] text-gray-400 sm:px-5">
      Diplomas
    </div>

    <div className="flex flex-col gap-3 px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3 text-[11px] text-gray-600">
        <ExamPagination
          totalPages={totalPages}
          setPage={setPage}
          page={page}
        />
      </div>

      <Link
        href="/admin/exam/Createexam"
        className="w-full bg-green-500 px-5 py-2.5 text-center text-[11px] font-medium text-white hover:bg-green-600 sm:w-auto"
      >
        + Create New Exam
      </Link>
    </div>
  </>
);}
