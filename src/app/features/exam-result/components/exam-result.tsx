"use client";

import { RotateCcw, FolderSearch } from "lucide-react";
import { ExamResultResponse } from "../typs/typsResulte";
import Link from "next/link";
type Props = {
  result: ExamResultResponse;
  onRestart: () => void;
};

export default function ResultsPage({ result, onRestart }: Props) {
  const submission = result.payload.submission;
  const analytics = result.payload.analytics;

  const correctPercent =
    submission.totalQuestions > 0
      ? (submission.correctAnswers / submission.totalQuestions) * 100
      : 0;

  return (
    <>
       <div className="flex items-center justify-between gap-3 text-xs text-gray-500">
        <span className="min-w-0 break-words">{submission.examTitle}</span>
        <span className="shrink-0">
          Question{" "}
          <span className="font-bold text-blue-600">
            {submission.totalQuestions}
          </span>{" "}
          of {submission.totalQuestions}
        </span>
      </div>

      <div className="mt-2 h-3 w-full bg-blue-600" />

      <h2 className="mt-5 text-lg font-semibold text-blue-600 md:mt-8 md:text-xl">
        Results: {submission.score}
      </h2>

      <div className="mt-4 flex flex-col gap-3 md:h-96 md:flex-row">
        {/* Chart */}
        <div className="flex w-full shrink-0 flex-col items-center justify-center border border-blue-200 bg-blue-50 py-6 md:w-56 md:py-0">
          <div
            className="flex size-40 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(#00bc7d 0% ${correctPercent}%, #ef4444 ${correctPercent}% 100%)`,
            }}
          >
            <div className="size-24 rounded-full bg-blue-50" />
          </div>

          <div className="mt-7 flex flex-col gap-1.5 text-xs text-gray-800">
            <div className="flex items-center gap-2">
              <span className="size-3 bg-emerald-500" />
              Correct: {submission.correctAnswers}
            </div>

            <div className="flex items-center gap-2">
              <span className="size-3 bg-red-500" />
              Incorrect: {submission.wrongAnswers}
            </div>
          </div>
        </div>

        {/* Answers */}
        <div className="max-h-96 min-w-0 flex-1 overflow-y-auto border border-dashed border-blue-200 p-3 md:max-h-none">
          {analytics.map((item, index) => (
            <div key={item.questionId} className="mb-5">
              <h3 className="break-words text-sm font-semibold text-blue-600 md:text-base">
                {index + 1}. {item.questionText}
              </h3>

              <div
                className={`mt-2 flex items-center gap-2.5 break-words p-3 text-xs text-gray-800 md:p-4 ${
                  item.isCorrect ? "bg-emerald-50" : "bg-red-50"
                }`}
              >
                <span
                  className={`flex size-3.5 shrink-0 items-center justify-center rounded-full border ${
                    item.isCorrect ? "border-emerald-500" : "border-red-600"
                  }`}
                >
                  <span
                    className={`size-2 rounded-full ${
                      item.isCorrect ? "bg-emerald-500" : "bg-red-600"
                    }`}
                  />
                </span>

                <span className="min-w-0">{item.selectedAnswer?.text}</span>
              </div>

              {!item.isCorrect && (
                <div className="mt-2 flex items-center gap-2.5 break-words bg-emerald-50 p-3 text-xs text-gray-800 md:p-4">
                  <span className="size-3.5 shrink-0 rounded-full border border-emerald-500" />
                  <span className="min-w-0">{item.correctAnswer?.text}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex gap-2.5">
        <button
          type="button"
          onClick={onRestart}
          className="flex flex-1 items-center justify-center gap-2 bg-gray-200 py-3 text-xs text-gray-800"
        >
          <RotateCcw size={16} /> Restart
        </button>

<Link
  href="/diplomas"
  className="flex flex-1 items-center justify-center gap-2 bg-blue-600 py-3 text-xs text-white"
>
  <FolderSearch size={16} /> Explore
</Link>      </div>
    </>
  );
}