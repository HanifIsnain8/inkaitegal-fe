import axiosInstance from "@/lib/axios";
import type {
  CreateDojoPayload,
  Dojo,
  GetAllDojoResponse,
  updateDojoPayload,
} from "@/types/dojo";

export const createDojo = async (payload: CreateDojoPayload) => {
  const response = await axiosInstance.post("/dojo", payload);

  return response.data;
};

export const getAllDojo = async (
  page = 1,
  limit = 10,
  dojoStatus?: "ACTIVE" | "INACTIVE",
): Promise<GetAllDojoResponse> => {
  const response = await axiosInstance.get<GetAllDojoResponse>("/dojo", {
    params: {
      page,
      limit,
      dojoStatus,
    },
  });

  return response.data;
};

export const getDojoById = async (dojoId: string): Promise<Dojo> => {
  const response = await axiosInstance.get<{
    status: string;
    message: string;
    data: Dojo;
  }>(`/dojo/${dojoId}`);

  return response.data.data;
};

export const updateDojo = async (
  dojoId: string,
  payload: updateDojoPayload,
) => {
  const response = await axiosInstance.patch(`/dojo/${dojoId}`, payload);

  return response.data;
};

export const updateDojoStatus = async (
  dojoId: string,
  dojoStatus: "ACTIVE" | "INACTIVE",
) => {
  const response = await axiosInstance.put(`/dojo/${dojoId}/status`, {
    dojoStatus,
  });

  return response.data;
};