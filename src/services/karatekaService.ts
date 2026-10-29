import axiosInstance from "@/lib/axios";
import type {
  GetAllKaratekaResponse,
  CreateKaratekaRequest,
  Karateka,
  UpdateKaratekaRequest,
  Role,
  UpdateKaratekaStatus,
} from "@/types/karateka";

export const createKarateka = async (data: CreateKaratekaRequest) => {
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });

  const response = await axiosInstance.post("/karateka", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const registerKarateka = async (data: any, dojoId: string) => {
  const formData = new FormData();
  formData.append("dojoId", dojoId);
  Object.keys(data).forEach((key) => {
    if (data[key] !== undefined && data[key] !== null) {
      formData.append(key, data[key]);
    }
  });

  const response = await axiosInstance.post("/karateka/register", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const getAllKarateka = async (
  page = 1,
  limit = 10,
  name?: string,
  dojoId?: string,
  status?: "ACTIVE" | "INACTIVE" | "PENDING" | "REJECTED",
  role?: Role,
): Promise<GetAllKaratekaResponse> => {
  const response = await axiosInstance.get<GetAllKaratekaResponse>(
    "/karateka",
    {
      params: {
        page,
        limit,
        name,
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
  page = 1,
  limit = 10,
  month?: string,
  year?: string,
) => {
  const response = await axiosInstance.get(
    `/karateka/${karatekaId}/attendances`,
    {
      params: {
        page,
        limit,
        month,
        year,
      },
    },
  );

  return response.data;
};

export const getTrainingLedByKaratekaId = async (
  karatekaId: string,
  page = 1,
  limit = 10,
  month?: string,
  year?: string,
) => {
  const response = await axiosInstance.get(
    `/karateka/${karatekaId}/training-led`,
    {
      params: {
        page,
        limit,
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
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });

  const response = await axiosInstance.patch(
    `/karateka/${karatekaId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
};

export const updateKaratekaStatus = async (
  karatekaId: string,
  payload: UpdateKaratekaStatus,
) => {
  const response = await axiosInstance.put(
    `/karateka/${karatekaId}/status`,
    payload,
  );

  return response.data;
};
