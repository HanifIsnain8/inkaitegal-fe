import axiosInstance from "@/lib/axios";
import type {
  AssessParticipantPayload,
  CreateExamPayload,
  GetAllExamResponse,
  GetExamHistoryResponse,
  GetExamParticipantsResponse,
  UpdateExamPayload,
} from "@/types/exam";

export const getAllExams = async (
  page = 1,
  limit = 10,
): Promise<GetAllExamResponse> => {
  const response = await axiosInstance.get<GetAllExamResponse>("/exam", {
    params: {
      page,
      limit,
    },
  });

  return response.data;
};

export const getExamById = async (examId: string) => {
  const response = await axiosInstance.get(`/exam/${examId}`);

  return response.data;
};

export const createExam = async (payload: CreateExamPayload) => {
  const response = await axiosInstance.post("/exam", payload);

  return response.data;
};

export const registerExamParticipants = async (
  examId: string,
  karatekaIds: string[],
) => {
  const response = await axiosInstance.post(`/exam/${examId}/participants`, {
    karatekaIds,
  });

  return response.data;
};

export const deleteParticipant = async (participantId: string) => {
  const response = await axiosInstance.delete(
    `/exam/participant/${participantId}`,
  );

  return response.data;
};

export const updateExam = async (
  examId: string,
  payload: UpdateExamPayload,
) => {
  const response = await axiosInstance.patch(`/exam/${examId}`, payload);

  return response.data;
};

export const deleteExam = async (examId: string) => {
  const response = await axiosInstance.delete(`/exam/${examId}`);

  return response.data;
};

export const getExamParticipants = async (
  examId: string,
  dojoId?: string,
  page = 1,
  limit = 10,
): Promise<GetExamParticipantsResponse> => {
  const response = await axiosInstance.get(`/exam/${examId}/participants`, {
    params: {
      dojoId,
      page,
      limit,
    },
  });

  return response.data;
};

export async function assessParticipant(
  participantId: string,
  data: AssessParticipantPayload,
) {
  const response = await axiosInstance.patch(
    `/exam/participant/${participantId}/assess`,
    data,
  );
  return response.data;
}

export const getExamHistory = async (
  karatekaId: string,
  page = 1,
  limit = 5,
): Promise<GetExamHistoryResponse> => {
  const response = await axiosInstance.get(`/exam/karateka/${karatekaId}`, {
    params: {
      page,
      limit,
    },
  });
  return response.data;
};
