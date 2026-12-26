"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, FileText, FolderSearch } from "lucide-react";
import Contentsidbar from "@/app/Sidebar/content";
import { useSubmissionDetails } from "../../examhistory/api/api";

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError } = useSubmissionDetails(id);

  if (isLoading) return <p className="p-10 text-center">Loading...</p>;
  if (isError || !data) return <p className="p-10 text-center text-red-500">Failed to load details</p>;

  const { submission, analytics } = data.payload;
  const percent = (submission.correctAnswers / submission.totalQuestions) * 100;

  return (
    <div className="flex min-h-screen">
      <Contentsidbar />

      <main className="min-h-screen w-full min-w-0 bg-white font-mono">
        <div className="border-b border-gray-100 px-4 py-2 text-xs text-gray-400">
          Exam History <span className="mx-1">/</span>
          <span className="text-blue-600">Details</span>
        </div>

        <div className="p-2 sm:p-4">
          <div className="flex gap-2">
            <Link href="/user/examhistory/components" className="flex w-9 shrink-0 items-center justify-center border border-blue-600 text-blue-600">
              <ChevronLeft size={18} />
            </Link>
            <div className="flex min-w-0 flex-1 items-center gap-3 bg-blue-600 p-3 text-white sm:p-4">
              <FileText className="size-7 shrink-0 sm:size-9" strokeWidth={1.5} />
              <h1 className="min-w-0 break-words font-sans text-lg font-semibold sm:text-2xl">
                {submission.examTitle}
              </h1>
            </div>
          </div>

          <h2 className="mt-5 text-lg font-semibold text-blue-600 md:text-xl">
            Results: {submission.score}%
          </h2>

          <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-start">
            <div className="flex w-full shrink-0 flex-col items-center border border-blue-200 bg-blue-50 py-8 lg:w-56">
              <div
                className="flex size-40 items-center justify-center rounded-full"
                style={{ background: `conic-gradient(#00bc7d 0% ${percent}%, #ef4444 ${percent}% 100%)` }}
              >
                <div className="size-24 rounded-full bg-blue-50" />
              </div>

              <div className="mt-7 flex flex-col gap-1.5 text-xs text-gray-800">
                <div className="flex items-center gap-2">
                  <span className="size-3 bg-emerald-500" /> Correct: {submission.correctAnswers}
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-3 bg-red-500" /> Incorrect: {submission.wrongAnswers}
                </div>
              </div>
            </div>

            <div className="min-w-0 flex-1 border border-dashed border-blue-200 p-3">
              {analytics.map((item, index) => (
                <div key={item.questionId} className="mb-5">
                  <h3 className="break-words text-sm font-semibold text-blue-600 md:text-base">
                    {index + 1}. {item.questionText}
                  </h3>

                  <div className={`mt-2 break-words p-4 text-xs text-gray-800 ${item.isCorrect ? "bg-emerald-50" : "bg-red-50"}`}>
                    {item.isCorrect ? "✓" : "✕"} {item.selectedAnswer?.text ?? "No answer"}
                  </div>

                  {!item.isCorrect && (
                    <div className="mt-2 break-words bg-emerald-50 p-4 text-xs text-gray-800">
                      ✓ {item.correctAnswer.text}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Link href="/diplomas" className="mt-5 flex items-center justify-center gap-2 bg-blue-600 py-3 text-xs text-white">
            <FolderSearch size={16} /> Explore
          </Link>
        </div>
      </main>
    </div>
  );
}