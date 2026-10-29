import axiosInstance from "@/lib/axios";
import type {
  AssessParticipantPayload,
  AssessParticipantResponse,
  AssignExaminerPayload,
  CreateExamPayload,
  GetAllExamResponse,
  GetExamDetailResponse,
  GetExamHistoryResponse,
  GetExamParticipantsResponse,
  UpdateExamPayload,
} from "@/types/exam";

// 1. Get All Exams
export const getAllExams = async (
  page = 1,
  limit = 10,
): Promise<GetAllExamResponse> => {
  const response = await axiosInstance.get<GetAllExamResponse>("/exam", {
    params: { page, limit },
  });
  return response.data;
};

// 2. Get Exam Detail by ID
export const getExamById = async (
  examId: string,
): Promise<GetExamDetailResponse> => {
  const response = await axiosInstance.get<GetExamDetailResponse>(
    `/exam/${examId}`,
  );
  return response.data;
};

// 3. Create Exam
export const createExam = async (payload: CreateExamPayload) => {
  const response = await axiosInstance.post("/exam", payload);
  return response.data;
};

// 4. Update Exam
export const updateExam = async (
  examId: string,
  payload: UpdateExamPayload,
) => {
  const response = await axiosInstance.patch(`/exam/${examId}`, payload);
  return response.data;
};

// 5. Delete Exam
export const deleteExam = async (examId: string) => {
  const response = await axiosInstance.delete(`/exam/${examId}`);
  return response.data;
};

// 6. Register Participants (Dojo Admin)
export const registerExamParticipants = async (
  examId: string,
  karatekaIds: string[],
) => {
  const response = await axiosInstance.post(`/exam/${examId}/participants`, {
    karatekaIds,
  });

  return response.data;
};

// 7. Get Exam Participants
export const getExamParticipants = async (
  examId: string,
  dojoId?: string,
  page = 1,
  limit = 10,
): Promise<GetExamParticipantsResponse> => {
  const response = await axiosInstance.get<GetExamParticipantsResponse>(
    `/exam/${examId}/participants`,
    {
      params: { dojoId, page, limit },
    },
  );
  return response.data;
};

// 8. Assign Examiner to Participants (Admin Pengcab)
export const assignExaminer = async (payload: AssignExaminerPayload) => {
  const response = await axiosInstance.post("/exam/assign-examiner", payload);
  return response.data;
};

// 9. Assess Participant (Examiner / Pengcab)
export const assessParticipant = async (
  participantId: string,
  data: AssessParticipantPayload,
): Promise<AssessParticipantResponse> => {
  const response = await axiosInstance.patch<AssessParticipantResponse>(
    `/exam/participant/${participantId}/assess`,
    data,
  );
  return response.data;
};

// 10. Delete Participant
export const deleteParticipant = async (participantId: string) => {
  const response = await axiosInstance.delete(
    `/exam/participant/${participantId}`,
  );
  return response.data;
};

// 11. Get Exam History by Karateka
export const getExamHistory = async (
  karatekaId: string,
  page = 1,
  limit = 5,
): Promise<GetExamHistoryResponse> => {
  const response = await axiosInstance.get<GetExamHistoryResponse>(
    `/exam/karateka/${karatekaId}`,
    {
      params: { page, limit },
    },
  );
  return response.data;
};
