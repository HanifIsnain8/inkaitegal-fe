import axiosInstance from "@/lib/axios";
import type {
  GetAllCompetitionResponse,
  CreateCompetitionRequest,
  UpdateCompetitionRequest,
} from "@/types/competition";

export const createCompetition = async (data: CreateCompetitionRequest) => {
  const response = await axiosInstance.post("/competitions", data);

  return response.data;
};

export const getAllCompetition = async (
  page = 1,
  limit = 10,
  karatekaId?: string,
): Promise<GetAllCompetitionResponse> => {
  const response = await axiosInstance.get("/competitions", {
    params: {
      page,
      limit,
      karatekaId,
    },
  });

  return response.data;
};

export const updateCompetition = async (
  competitionId: string,
  data: UpdateCompetitionRequest,
) => {
  const response = await axiosInstance.patch(
    `/competitions/${competitionId}`,
    data,
  );

  return response.data;
};

export const deleteCompetition = async (competitionId: string) => {
  const response = await axiosInstance.delete(`/competitions/${competitionId}`);

  return response.data;
};
