export type QuestionDetailsType = {
  status: boolean;
  code: number;
  payload: {
    question: {
      id: string;
      text: string;
      examId: string;
      immutable: boolean;
      createdAt: string;
      updatedAt: string;
      exam: {
        id: string;
        title: string;
      };
      answers: {
        id: string;
        text: string;
      }[];
    };
  };
};