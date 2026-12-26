"use client"
import useDiplomas from '@/app/features/diploma/hooks/useDiplomas';
import React from 'react'
import { useState } from 'react';
import Link from "next/link";
import {  useDiplomaActionsDelete } from '../../DiplomaActions/DiplomaDelete/hooks/hooks';
import useAllExams from '../Hooks/useExams';
import { ExamsResponse } from '../typs/typs';
import { ExamActionsApiDelete } from '../ExamActions/DeleteExam/api/apiDeleteExam';
import { useDeleteExam } from '../ExamActions/DeleteExam/hooks/useDeleteExam';

interface ExamTableProps {
  useAllExamsResp: ExamsResponse | undefined;
    isLoading: boolean;

}

export default function ExamTable({useAllExamsResp , isLoading}:ExamTableProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  // const {mutateAsync , isPending , variables } = useDiplomaActionsDelete()
    console.log("data2" , useAllExamsResp);
    const { mutateAsync: deleteExam, isPending } = useDeleteExam();

  return (

    

<table className="w-full table-fixed text-left">
  <thead>
    <tr className="bg-blue-600 text-[10px] font-semibold text-white">
      <th className="w-[62px] px-3 py-2">Image</th>
      <th className="w-[108px] px-3 py-2">Title</th>
      <th className="px-3 py-2">Description</th>
      <th className="w-[60px] px-3 py-2 text-right">Sort ⇅</th>
    </tr>
  </thead>

  <tbody className="divide-y divide-gray-100">
{isLoading ? (
  <tr>
    <td colSpan={4} className="px-3 py-6 text-center text-xs text-gray-500">
      Loading...
    </td>
  </tr>
) : (
  useAllExamsResp?.payload.data.map((exam) => (
    <tr key={exam.id}>
      <td className="px-3 py-2">
        <img src={exam.image} alt={exam.title} className="size-[38px] object-cover" />
      </td>
      <td className="px-3 py-2 text-[10px]">{exam.title}</td>
      <td className="px-3 py-2">
        <p className="line-clamp-3 pr-6 text-[9px] leading-[14px] text-gray-500">
          {exam.description}
        </p>
      </td>
      <td className="px-3 py-2 text-right">
        <div className="relative inline-block">
          {openId === exam.id && (
            <div className="absolute bottom-full right-0 z-50 mb-1 w-[100px] border border-gray-200 bg-white py-1.5 text-left shadow-md">




      <Link
  href={`/admin/Examdetails/${exam.id}`}
  onClick={() => setOpenId(null)}
  className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
>
  <span className="text-emerald-500">✏️</span>
  View
</Link>



{!exam.immutable && (
  <Link
    href={`/admin/exam/examedit/${exam.id}`}
    onClick={() => setOpenId(null)}
    className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
  >
    <span className="text-emerald-500">👁</span>
    Edit
  </Link>
)}
      {!exam.immutable && (
          <button
                onClick={ async () => {
                  setOpenId(null)
             const dataExamActionsApiDelete = await  await deleteExam(exam.id);
             console.log(dataExamActionsApiDelete);
             
                }}
                className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
              >
                <span className="text-red-500">🗑</span>
                Delete
              </button>
      )}
    
            </div>
          )}

          <button
            onClick={() => setOpenId(openId === exam.id ? null : exam.id)}
            className="bg-gray-200 px-2 py-1 text-[10px] font-bold"
          >
            ···
          </button>
        </div>
      </td>
    </tr>
  ))
)}</tbody>
</table>


  )
}
