import axiosInstance from "@/lib/axios";
import type {
  CreateTrainingRequest,
  GetTrainingResponse,
  UpdateTrainingRequest,
} from "@/types/training";

export const getAllTrainings = async (
  page = 1,
  limit = 10,
  dojoId?: string,
  month?: string,
  year?: string,
) => {
  const response = await axiosInstance.get<GetTrainingResponse>("/trainings", {
    params: {
      page,
      limit,
      dojoId,
      month,
      year,
    },
  });

  return response.data;
};

export const getTrainingById = async (trainingId: string) => {
  const response = await axiosInstance.get(`/trainings/${trainingId}`);

  return response.data;
};

export const createTraining = async (data: CreateTrainingRequest) => {
  const response = await axiosInstance.post("/trainings", data);

  return response.data;
};

export const updateTraining = async (
  trainingId: string,
  data: UpdateTrainingRequest,
) => {
  const response = await axiosInstance.put(`/trainings/${trainingId}`, data);

  return response.data;
};

export const deleteTraining = async (trainingId: string) => {
  const response = await axiosInstance.delete(`/trainings/${trainingId}`);

  return response.data;
};
