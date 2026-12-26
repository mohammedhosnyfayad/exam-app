export type ExamResultResponse = {
  status: boolean;
  code: number;
  payload: {
    submission: {
      id: string;
      examId: string;
      examTitle: string;
      score: number;
      totalQuestions: number;
      correctAnswers: number;
      wrongAnswers: number;
      submittedAt: string;
    };
    analytics: {
      questionId: string;
      questionText: string;
      selectedAnswer: {
        id: string;
        text: string;
      };
      isCorrect: boolean;
      correctAnswer: {
        id: string;
        text: string;
      };
    }[];
  };
};


export type SubmitExamBody = {
  examId: string;
  answers: {
    questionId: string;
    answerId: string;
  }[];
  startedAt: string;
};