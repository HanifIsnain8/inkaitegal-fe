import axiosInstance from "@/lib/axios";
import type {
  GetAllCompetitionResponse,
  CreateCompetitionRequest,
  UpdateCompetitionRequest,
  UpdateCompetitionStatus,
} from "@/types/competition";

export const createCompetition = async (data: CreateCompetitionRequest) => {
  const formData = new FormData();

  formData.append("competitionName", data.competitionName);
  formData.append("level", data.level);
  formData.append("category", data.category);
  formData.append("achievement", data.achievement);
  formData.append("competitionDate", data.competitionDate);
  formData.append("karatekaId", data.karatekaId);

  if (data.proof) {
    formData.append("proof", data.proof);
  }

  const response = await axiosInstance.post("/competitions", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const updateCompetition = async (
  competitionId: string,
  data: UpdateCompetitionRequest,
) => {
  const formData = new FormData();

  // Selalu kirim string nilai field yang ada
  if (data.competitionName)
    formData.append("competitionName", data.competitionName);
  if (data.level) formData.append("level", data.level);
  if (data.category) formData.append("category", data.category);
  if (data.achievement) formData.append("achievement", data.achievement);
  if (data.competitionDate)
    formData.append("competitionDate", data.competitionDate);

  // Kirim file hanya jika user memilih file baru
  if (data.proof) {
    formData.append("proof", data.proof);
  }

  const response = await axiosInstance.patch(
    `/competitions/${competitionId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
};

export const getAllCompetition = async (
  page = 1,
  limit = 10,
  karatekaId?: string,
  dojoId?: string,
  status?: "PENDING" | "APPROVED" | "REJECTED",
): Promise<GetAllCompetitionResponse> => {
  const response = await axiosInstance.get("/competitions", {
    params: {
      page,
      limit,
      karatekaId,
      dojoId,
      status,
    },
  });

  return response.data;
};

export const getCompetitionById = async (competitionId: string) => {
  const response = await axiosInstance.get(`/competitions/${competitionId}`);

  return response.data.data;
};

export const deleteCompetition = async (competitionId: string) => {
  const response = await axiosInstance.delete(`/competitions/${competitionId}`);

  return response.data;
};

export const updateCompetitionStatus = async (
  competitionId: string,
  payload: UpdateCompetitionStatus,
) => {
  const response = await axiosInstance.patch(
    `/competitions/${competitionId}/status`,
    payload,
  );

  return response.data;
};