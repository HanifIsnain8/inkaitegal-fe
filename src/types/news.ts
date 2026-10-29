import type { PaginationData } from "./pagination";

export interface News {
  newsId: string;
  title: string;
  content: string;
  imageUrl: string;
  author: {
    userId: string;
    username: string;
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
  data: {
    items: News[];
    pagination: PaginationData;
  };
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
