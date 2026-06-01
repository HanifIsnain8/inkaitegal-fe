export interface News {
  newsId: string;
  title: string;
  content: string;
  imageUrl: string;

  author: {
    userId: string;
    name: string;
  };

  dojo: {
    dojoId: string;
    dojoName: string;
  } | null;

  createdAt: string;
}

export interface GetAllNewsResponse {
  status: string;
  message: string;
  data: News[];
}

export interface CreateNewsPayload {
  title: string;
  content: string;
  image: File;
}

export interface UpdateNewsPayload {
  title: string;
  content: string;
  image?: File | null;
}
