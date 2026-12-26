"use client";

import useExam from "@/app/features/exam/hooks/UseExam";
import useExamDetails from "../../getDiplomaDetails/hooks/useGetDiploma";
import ExamQuestionsTable from "./ExamQuestionsTable/ExamQuestionsTable";
import AsideBar from "../../../AsideBar";
import Link from "next/link";
import {  useDeleteExam } from "../../ExamActions/DeleteExam/hooks/useDeleteExam";
type Props = {
  id: string;
enabled?: boolean;
};

export default function ViewExam({id}:Props) {
  const datauseExamDetails = useExamDetails({id})
  console.log("datauseExamDetails" , datauseExamDetails);
  const {mutateAsync:mutateAsyncdelete , isPending } = useDeleteExam()
  
  return (
    <>
    <div className="flex min-h-screen bg-gray-100 font-mono text-gray-800">
      {/* Sidebar */}
 <AsideBar/>
      {/* Main */}
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-gray-200 bg-white px-4 py-2.5 text-[10px] text-gray-400">
          Exams /{" "}
          <span className="text-blue-600">{datauseExamDetails.data?.payload?.exam.immutable}</span>
        </div>

        {/* Title + actions */}
        <div className="flex items-center justify-between bg-white px-4 py-3">
          <h2 className="text-xs font-semibold text-gray-900">
            {datauseExamDetails.data?.payload?.exam.title}
             <p className="mt-3 text-left text-[9px] text-gray-400">Diploma : {datauseExamDetails.data?.payload.exam.diploma.title}</p>
          </h2>
                   

          <div className="flex items-center gap-2">
{datauseExamDetails.data?.payload?.exam.immutable && (
  <button disabled className="flex items-center gap-1.5 bg-gray-200 px-4 py-2 text-[10px] text-gray-600">
    <span>⊘</span> Immutable
  </button>
)}

{!datauseExamDetails.data?.payload?.exam.immutable && (
  <Link
  href={`/admin/exam/examedit/${id}`}
  className="flex items-center gap-1.5 bg-blue-600 px-4 py-2 text-[10px] text-white hover:bg-blue-700"
>
  <span>✎</span> Edit
</Link>
)}
{!datauseExamDetails.data?.payload?.exam.immutable && (
<button
  type="button"
  disabled={isPending}
  onClick={function () {
    mutateAsyncdelete(id);
  }}
  className="flex items-center gap-1.5 bg-red-600 px-4 py-2 text-[10px] text-white hover:bg-red-700 disabled:opacity-50"
>
  {isPending ? "Deleting..." : "Delete"}
</button>
)}
          </div>
        </div>

        {/* Exam Details */}
        <section className="m-3 bg-white p-2.5">
          <p className="text-[9px] text-gray-400">Image</p>
          <img
            src={datauseExamDetails.data?.payload?.exam.image}
            alt={datauseExamDetails.data?.payload?.exam.title}
            className="mt-1 size-[155px] object-cover"
          />

          <p className="mt-3 text-[9px] text-gray-400">Title</p>
          <p className="mt-0.5 text-[10px] text-gray-900">
            {datauseExamDetails.data?.payload?.exam.title}
          </p>

          <p className="mt-3 text-[9px] text-gray-400">Description</p>
          <p className="mt-0.5 text-[10px] leading-[14px] text-gray-800">
            {datauseExamDetails.data?.payload?.exam.description}
          </p>

          <p className="mt-3 text-[9px] text-gray-400">Diploma</p>
          <p className="mt-0.5 text-[10px] leading-[14px] text-gray-800">
            {datauseExamDetails.data?.payload.exam.diploma.title}
          </p>

                    <p className="mt-3 text-[9px] text-gray-400">Duration</p>
          <p className="mt-0.5 text-[10px] leading-[14px] text-gray-800">
            {datauseExamDetails.data?.payload.exam.duration} Minutes
          </p>

                    <p className="mt-3 text-[9px] text-gray-400">No. of Questions</p>
          <p className="mt-0.5 text-[10px] leading-[14px] text-gray-800">
            {datauseExamDetails.data?.payload.exam.questionsCount} Minutes
          </p>

        </section>

        {/* Questions */}
        <div className="m-3">
          <ExamQuestionsTable id={id} />
        </div>
      </main>
    </div>

    </>
  );
}