import axiosInstance from "@/lib/axios";
import type {
  GetAllKaratekaResponse,
  CreateKaratekaRequest,
  Karateka,
  UpdateKaratekaRequest,
  Role,
} from "@/types/karateka";

export const createKarateka = async (data: CreateKaratekaRequest) => {
  const response = await axiosInstance.post("/karateka", data);

  return response.data;
};

export const getAllKarateka = async (
  page = 1,
  limit = 10,
  dojoId?: string,
  status?: "ACTIVE" | "INACTIVE",
  role?: Role,
): Promise<GetAllKaratekaResponse> => {
  const response = await axiosInstance.get<GetAllKaratekaResponse>(
    "/karateka",
    {
      params: {
        page,
        limit,
        dojoId,
        status,
        role,
      },
    },
  );

  return response.data;
};

export const getKaratekaById = async (
  karatekaId: string,
): Promise<Karateka> => {
  const response = await axiosInstance.get(`/karateka/${karatekaId}`);

  return response.data.data;
};

export const getAttendancesByKaratekaId = async (
  karatekaId: string,
  month?: string,
  year?: string,
) => {
  const response = await axiosInstance.get(
    `/karateka/${karatekaId}/attendances`,
    {
      params: {
        month,
        year,
      },
    },
  );

  return response.data;
};

export const updateKarateka = async (
  karatekaId: string,
  data: UpdateKaratekaRequest,
) => {
  const response = await axiosInstance.put(`/karateka/${karatekaId}`, data);

  return response.data;
};

export const updateKaratekaStatus = async (
  karatekaId: string,
  status: "ACTIVE" | "INACTIVE",
) => {
  const response = await axiosInstance.put(`/karateka/${karatekaId}/status`, {
    status,
  });

  return response.data;
};

export const deleteKarateka = async (karatekaId: string) => {
  const response = await axiosInstance.delete(`/karateka/${karatekaId}`);

  return response.data;
};
