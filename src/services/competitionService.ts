import axiosInstance from "@/lib/axios";
import type {
  GetCompetitionResponse,
  CreateCompetitionRequest,
  UpdateCompetitionRequest,
} from "@/types/competition";

export const createCompetition = async (data: CreateCompetitionRequest) => {
  const response = await axiosInstance.post("/competitions", data);

  return response.data;
};

export const getCompetitionByKaratekaId = async (
  karatekaId: string,
): Promise<GetCompetitionResponse> => {
  const response = await axiosInstance.get(
    `/competitions?karatekaId=${karatekaId}`,
  );

  return response.data;
};

export const updateCompetition = async (
  competitionId: string,
  data: UpdateCompetitionRequest,
) => {
  const response = await axiosInstance.put(
    `/competitions/${competitionId}`,
    data,
  );

  return response.data;
};

export const deleteCompetition = async (competitionId: string) => {
  const response = await axiosInstance.delete(`/competitions/${competitionId}`);

  return response.data;
};
