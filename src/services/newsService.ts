import axiosInstance from "@/lib/axios";
import type {
  CreateNewsPayload,
  GetAllNewsResponse,
  News,
  UpdateNewsPayload,
} from "@/types/news";

export const createNews = async (payload: CreateNewsPayload) => {
  const formData = new FormData();

  formData.append("title", payload.title);
  formData.append("content", payload.content);
  formData.append("image", payload.image);

  const response = await axiosInstance.post("/news", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const getAllNews = async (
  page = 1,
  limit = 10,
  title?: string,
  authorId?: string,
  dojoId?: string,
): Promise<GetAllNewsResponse> => {
  const response = await axiosInstance.get<GetAllNewsResponse>("/news", {
    params: {
      page,
      limit,
      title,
      authorId,
      dojoId,
    },
  });

  return response.data;
};

export const getNewsById = async (newsId: string): Promise<News> => {
  const response = await axiosInstance.get<{
    status: string;
    message: string;
    data: News;
  }>(`/news/${newsId}`);

  return response.data.data;
};

export const getNewsByDojoId = async (
  dojoId: string,
): Promise<GetAllNewsResponse> => {
  const response = await axiosInstance.get<GetAllNewsResponse>(
    `/news?dojoId=${dojoId}`,
  );

  return response.data;
};

export const getNewsByAuthorId = async (
  authorId: string,
): Promise<GetAllNewsResponse> => {
  console.log(authorId);
  const response = await axiosInstance.get<GetAllNewsResponse>(
    `/news?authorId=${authorId}`,
  );

  return response.data;
};

export const updateNews = async (
  newsId: string,
  payload: UpdateNewsPayload,
) => {
  const formData = new FormData();

  formData.append("title", payload.title);
  formData.append("content", payload.content);
  if (payload.image) {
    formData.append("image", payload.image);
  }

  const response = await axiosInstance.put(`/news/${newsId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const deleteNews = async (newsId: string) => {
  const response = await axiosInstance.delete(`/news/${newsId}`);

  return response.data;
};
