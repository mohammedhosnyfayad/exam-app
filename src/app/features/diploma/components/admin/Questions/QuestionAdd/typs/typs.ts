export type QuestionCreateType = {
  text: string;
  examId: string;
  answers: {
    text: string;
    isCorrect: boolean;
  }[];
};

export type QuestionCreateByExamIdType = {
  text: string;
  answers: {
    text: string;
    isCorrect: boolean;
  }[];
};

export type BulkQuestionCreateType = {
  questions: {
    text: string;
    answers: {
      text: string;
      isCorrect: boolean;
    }[];
  }[];
};