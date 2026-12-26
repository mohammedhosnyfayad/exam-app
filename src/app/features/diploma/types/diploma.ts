export type Diploma = {
  id: string;
  title: string;
  description: string;
  image: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
};

export type DiplomaResponse = {
  status: boolean;
  code: number;
  payload: {
    data: Diploma[];
    metadata: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };}






  export type UploadResponse = {
  status: boolean;
  code: number;
  payload: {
    url: string;
  };
};



export type DiplomaFormData  = {
  title: string;
  description: string;
  image: string;
};
export type CreateDiplomaResponse = {
  diploma: {
    id: string;
    title: string;
    description: string;
    image: string;
    immutable: boolean;
    createdAt: string;
    updatedAt: string;
  };
};


export type DiplomaDetailsResponse = {
  status: boolean;
  code: number;
  payload: {
    diploma: {
      id: string;
      title: string;
      description: string;
      image: string;
      immutable: boolean;
      createdAt: string;
      updatedAt: string;
      exams: {
        id: string;
        title: string;
        description: string;
        image: string;
        duration: number;
        createdAt: string;
        questionsCount: number;
      }[];
    };
  };
};