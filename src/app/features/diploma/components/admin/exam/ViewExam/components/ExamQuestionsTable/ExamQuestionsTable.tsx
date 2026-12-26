"use client"
import useExam from '@/app/features/exam/hooks/UseExam';
import React, { useState } from 'react'
import Link from "next/link";
type Props = {
  id: string;
};


export default function ExamQuestionsTable({id}:Props) {
    const {isLoading ,data:datauseExam} = useExam({id})
    const [openId, setOpenId] = useState<string | null>(null);
  console.log("datauseExam", datauseExam);
  // const questions = datauseExam.data?.payload.questions
  

  return (
    <div className="bg-white">
  <div className="flex items-center justify-between bg-blue-600 px-3 py-2 text-[10px] font-medium text-white">
    <span>Exam Questions</span>
   <Link href={`/admin/question/createquestionID/${id}`} className="text-[10px]">
  + Add Questions
</Link>
  </div>

  <table className="w-full text-left">
    <thead className="bg-gray-100 text-[9px] text-gray-600">
      <tr>
        <th className="px-3 py-2 font-medium">Title</th>
        <th className="px-3 py-2 text-right font-medium">Sort</th>
      </tr>
    </thead>
    <tbody>
      {isLoading ? (
        <tr>
          <td colSpan={2} className="px-3 py-6 text-center text-xs text-gray-500">
            Loading...
          </td>
        </tr>
      ) : (
        datauseExam?.payload.questions?.map((question) => (
    <tr key={question.id} className="border-b border-gray-100">
  <td className="px-3 py-2 text-[10px]">{question.text}</td>

  <td className="px-3 py-2 text-right relative">
    <button
      onClick={function () {
        setOpenId(openId === question.id ? null : question.id);
      }}
      className="bg-gray-200 px-2 py-1 text-[10px] font-bold"
    >
      ···
    </button>

{openId === question.id && (
  <div className="absolute right-0 top-full z-20 mt-1 w-40 border border-gray-200 bg-white py-1 text-left shadow-lg">
    {question.immutable ? (
      <p className="px-3 py-2 text-xs text-gray-400">Immutable</p>
    ) : (
      <>
        <Link
          href={`/admin/question/editquestion/${question.id}`}
          className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
        >
          <span className="text-emerald-500">👁</span>
          Edit
        </Link>

        <button
          type="button"
          className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
        >
          <span className="text-red-500">🗑</span>
          Delete
        </button>
      </>
    )}
  </div>
)}  </td>
</tr>
        ))
      )}
    </tbody>
  </table>
</div>
  )
}
