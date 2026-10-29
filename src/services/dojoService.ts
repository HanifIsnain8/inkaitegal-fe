import axiosInstance from "@/lib/axios";
import type {
  CreateDojoPayload,
  Dojo,
  DojoStatus,
  GetAllDojoResponse,
  UpdateDojoPayload,
} from "@/types/dojo";

export const createDojo = async (payload: CreateDojoPayload) => {
  const response = await axiosInstance.post("/dojo", payload);

  return response.data;
};

export const getAllDojo = async (
  page = 1,
  limit = 10,
  dojoStatus?: DojoStatus,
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
  payload: UpdateDojoPayload,
) => {
  const response = await axiosInstance.patch(`/dojo/${dojoId}`, payload);

  return response.data;
};

export const updateDojoStatus = async (
  dojoId: string,
  dojoStatus: DojoStatus,
  rejectionReason?: string,
) => {
  const response = await axiosInstance.put(`/dojo/${dojoId}/status`, {
    dojoStatus,
    rejectionReason,
  });

  return response.data;
};

export const getDojoMap = async () => {
  const response = await axiosInstance.get("/dojo/map"); 

  return response.data;
};