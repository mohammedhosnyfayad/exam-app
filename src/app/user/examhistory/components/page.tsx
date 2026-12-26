"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronLeft, History, Loader2 } from "lucide-react";
import Contentsidbar from "@/app/Sidebar/content";

type Submission = {
  id: string;
  userId: string;
  examId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  startedAt: string;
  submittedAt: string;
  createdAt: string;
  updatedAt: string;
  exam: {
    id: string;
    title: string;
    duration: number;
  };
};

type HistoryResponse = {
  status: boolean;
  code: number;
  payload: {
    data: Submission[];
    metadata: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
};

async function getExamHistory(): Promise<HistoryResponse> {
  const response = await fetch("/api/getExamHistory?page=1&limit=50");
  if (!response.ok) {
    throw new Error("Failed to load history");
  }
  return response.json();
}

export default function ExamHistory() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["examHistory"],
    queryFn: getExamHistory,
  });

  const submissions = data?.payload?.data ?? [];

  return (
    <div className="flex min-h-screen">
      <Contentsidbar />

      <main className="min-h-screen w-full min-w-0 bg-white font-mono">
        <div className="border-b border-gray-100 px-4 py-2 text-xs text-gray-400">
          <span className="text-blue-600">Exam History</span>
        </div>

        <div className="p-2 sm:p-4">
          <div className="flex gap-2">
            <Link href="/diplomas" className="flex w-9 shrink-0 items-center justify-center border border-blue-600 text-blue-600">
              <ChevronLeft size={18} />
            </Link>
            <div className="flex min-w-0 flex-1 items-center gap-3 bg-blue-600 p-3 text-white sm:p-4">
              <History className="size-7 shrink-0 sm:size-9" strokeWidth={1.5} />
              <h1 className="font-sans text-lg font-semibold sm:text-2xl">Exam History</h1>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-4 sm:mt-6 sm:p-4">
            {isLoading ? (
              <div className="flex justify-center py-10 text-blue-600">
                <Loader2 className="size-8 animate-spin" />
              </div>
            ) : isError ? (
              <div className="flex flex-col items-center gap-3 py-10">
                <p className="text-sm text-red-500">Failed to load history</p>
                <button type="button" onClick={() => refetch()} className="bg-blue-600 px-4 py-2 text-xs text-white">
                  Try again
                </button>
              </div>
            ) : submissions.length === 0 ? (
              <p className="py-10 text-center text-sm text-gray-500">No exams yet</p>
            ) : (
              <>
                {submissions.map((item) => (
                  <div key={item.id} className="flex flex-col gap-3 bg-blue-50 p-3 sm:flex-row sm:items-center">
                    <div
                      className={`flex size-16 shrink-0 items-center justify-center border text-lg font-bold ${
                        item.score >= 50
                          ? "border-emerald-300 bg-emerald-50 text-emerald-600"
                          : "border-red-300 bg-red-50 text-red-600"
                      }`}
                    >
                      {item.score}%
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2 className="break-words text-base font-semibold text-blue-600">{item.exam.title}</h2>
                      <p className="mt-1 text-xs text-gray-500">
                        {new Date(item.submittedAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-800">
                        <span>Questions: {item.totalQuestions}</span>
                        <span className="text-emerald-600">Correct: {item.correctAnswers}</span>
                        <span className="text-red-600">Incorrect: {item.wrongAnswers}</span>
                      </div>
                    </div>

                    <Link
                      href={`/user/SubmissionDetails/${item.id}`}
                      className="flex items-center justify-center gap-2 bg-blue-600 px-4 py-2 text-xs text-white"
                    >
                      DETAILS <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}

                <p className="text-center text-sm text-gray-600">End of list</p>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}