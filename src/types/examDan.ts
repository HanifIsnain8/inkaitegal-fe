import type { Belt } from "./karateka";

export type ExamDanStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface KaratekaSimple {
  karatekaId: string;
  name: string;
}

export interface ExamDan {
  examDanId: string;
  danLevel: Belt;
  examDate: string;
  location: string;
  certificateUrl?: string;
  status: ExamDanStatus;
  rejectionReason?: string;
  karateka: KaratekaSimple;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExamDanPayload {
  danLevel: Belt;
  examDate: string;
  location: string;
  certificate?: File;
}

export interface UpdateExamDanPayload {
  danLevel?: Belt;
  examDate?: string;
  location?: string;
  certificate?: File;
}

export interface UpdateExamDanStatusPayload {
  status: ExamDanStatus;
  rejectionReason?: string;
}

export interface ExamDanFilterParams {
  page?: number;
  limit?: number;
  karatekaId?: string;
  dojoId?: string;
  status?: ExamDanStatus;
}
