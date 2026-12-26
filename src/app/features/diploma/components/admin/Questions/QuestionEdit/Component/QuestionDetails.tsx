"use client"
import Link from "next/link";
import { Ban, ExternalLink, PenLine, Trash2 } from "lucide-react";
import AsideBar from "@/app/features/diploma/components/admin/AsideBar";
import useExamDetails from "../../../exam/getDiplomaDetails/hooks/useGetDiploma";
import { GetQuestionById } from "../api/QuestionEditapi";
import { useGetQuestionById } from "../hooks/QuestionEditHooks";
import { useState } from "react";
import { useQuestionsHooksDelete } from "../../QuestionsDelete/hooks/QuestionAddHooks";

export default function QuestionDetails({id}:{ id: string }) {
    const {data ,isLoading} =  useGetQuestionById(id)
const { mutateAsync: deleteQuestion, isPending } = useQuestionsHooksDelete();    console.log("data",data);
      const question = data?.payload.question;
  return (
    <div className="flex min-h-screen bg-gray-100 font-mono">
          <AsideBar />

      <main className="min-w-0 flex-1">
        {/* Breadcrumb */}
<nav className="flex h-11 items-center gap-2 border-b border-gray-200 bg-white px-4 text-sm text-gray-400">
  <Link href="/admin/getExam">Exams</Link>
  <span>/</span>
  <Link
    href={`/admin/Examdetails/${question?.exam.id}`}
    className="max-w-48 truncate"
  >
    {question?.exam.title}
  </Link>
  <span>/</span>
  <Link href={`/admin/Examdetails/${question?.exam.id}`}>Questions</Link>
  <span>/</span>
  <span className="truncate text-blue-600">{question?.text}</span>
</nav>

        {/* Header */}
        <header className="flex items-center justify-between gap-4 bg-white px-6 py-4">
<div className="min-w-0">
  <h1 className="font-sans text-lg font-semibold text-black">
    {question?.text}
  </h1>
  <p className="mt-0.5 flex items-center gap-1 text-sm text-gray-400">
    <span className="font-sans">Exam:</span>
    <Link
      href={`/admin/Examdetails/${question?.exam.id}`}
      className="flex items-center gap-1 font-sans underline"
    >
      {question?.exam.title}
      <ExternalLink className="size-3.5" />
    </Link>
  </p>
</div>
<div className="flex shrink-0 gap-2.5">
  {question?.immutable === true && (
    <button
      type="button"
      disabled
      className="flex h-10 w-[135px] items-center justify-center gap-2.5 bg-gray-200 text-sm text-gray-800"
    >
      <Ban className="size-[18px]" />
      Immutable
    </button>
  )}

  {question?.immutable === false && (
    <>
<Link
  href={`/admin/question/PageEdit/${id}`}
  className="flex h-10 w-[94px] items-center justify-center gap-2.5 bg-blue-600 text-sm text-white hover:bg-blue-700"
>
  <PenLine className="size-[18px]" />
  Edit2
</Link>

      <button onClick={()=>{
        deleteQuestion(id)
      }}
        type="button"
        className="flex h-10 w-[110px] items-center justify-center gap-2.5 bg-red-600 text-sm text-white hover:bg-red-700"
      >
        <Trash2 className="size-[18px]" />
        Delete
      </button>
    </>
  )}
</div>        </header>

        {/* Details */}
        <div className="p-6">
{isLoading ? (
  <div className="p-4 text-center text-gray-500">
    Loading...
  </div>
) : (
  <section className="space-y-4 border border-gray-200 bg-white p-4 text-sm">
    <div>
      <p className="mb-1 text-gray-400">Headline</p>
      <p className="text-gray-800">{question?.text}</p>
    </div>

    <div>
      <p className="mb-1 text-gray-400">Exam</p>
      <Link
        href={`/admin/Examdetails/${question?.exam.id}`}
        className="flex w-fit items-center gap-2 text-gray-800"
      >
        {question?.exam.title}
        <ExternalLink className="size-4" />
      </Link>
    </div>

    <div>
      <p className="mb-1 text-gray-400">Answers</p>
      <p className="text-gray-800">{question?.answers.length}</p>
    </div>
  </section>
)}       </div>
      </main>
    </div>
  );
}