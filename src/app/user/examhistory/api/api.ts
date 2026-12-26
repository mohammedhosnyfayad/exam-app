import { ExamDetailsResponse } from "@/app/features/diploma/components/admin/exam/ExamActions/EditExam/typeEditExam";
import { useQuery } from "@tanstack/react-query";

export default function useExamHistory() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["examHistory"],
    queryFn: async function () {
      const response = await fetch("/api/getExamHistory?page=1&limit=50");

      if (!response.ok) {
        throw new Error("failed");
      }

      return response.json();
    },
  });

  return {
    data,
    isLoading,
    isError,
  };
}


type Props = {
  id: string;
};


type Answer = { id: string; text: string };

type DetailsResponse = {
  payload: {
    submission: {
      examTitle: string;
      score: number;
      totalQuestions: number;
      correctAnswers: number;
      wrongAnswers: number;
    };
    analytics: {
      questionId: string;
      questionText: string;
      selectedAnswer: Answer | null;
      isCorrect: boolean;
      correctAnswer: Answer;
    }[];
  };
};

export function useSubmissionDetails(id: string) {
  return useQuery<DetailsResponse>({
    queryKey: ["submissionDetails", id],
    queryFn: async () => {
      const response = await fetch(`/api/SubmissionDetails/${id}`);
      if (!response.ok) throw new Error("Failed to load details");
      return response.json();
    },
  });
}