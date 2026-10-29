
import axiosInstance from "@/lib/axios";
import type {
  CreateExamDanPayload,
  ExamDan,
  ExamDanFilterParams,
  UpdateExamDanPayload,
  UpdateExamDanStatusPayload,
} from "@/types/examDan";

// 1. Get All Exam Dan (Dengan Pagination & Filter)
export const getExamDans = async (params?: ExamDanFilterParams) => {
  const response = await axiosInstance.get("/exam-dan", { params });
  return response.data;
};

// 2. Get Exam Dan By ID
export const getExamDanById = async (id: string): Promise<ExamDan> => {
  const response = await axiosInstance.get(`/exam-dan/${id}`);
  return response.data.data;
};

// 3. Create Exam Dan (Multipart Form Data)
export const createExamDan = async (payload: CreateExamDanPayload) => {
  const formData = new FormData();
  formData.append("danLevel", payload.danLevel);
  formData.append("examDate", payload.examDate);
  formData.append("location", payload.location);

  if (payload.certificate) {
    formData.append("certificate", payload.certificate);
  }

  const response = await axiosInstance.post("/exam-dan", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// 4. Update Exam Dan User (Multipart Form Data)
export const updateExamDan = async (
  id: string,
  payload: UpdateExamDanPayload,
) => {
  const formData = new FormData();
  if (payload.danLevel) formData.append("danLevel", payload.danLevel);
  if (payload.examDate) formData.append("examDate", payload.examDate);
  if (payload.location) formData.append("location", payload.location);
  if (payload.certificate) formData.append("certificate", payload.certificate);

  const response = await axiosInstance.patch(`/exam-dan/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// 5. Update Status (Approve / Reject oleh Admin)
export const updateExamDanStatus = async (
  id: string,
  payload: UpdateExamDanStatusPayload,
) => {
  const response = await axiosInstance.put(`/exam-dan/${id}/status`, payload);
  return response.data;
};

// 6. Delete Exam Dan
export const deleteExamDan = async (id: string) => {
  const response = await axiosInstance.delete(`/exam-dan/${id}`);
  return response.data;
};
