import type { PaginationData } from "./pagination";

export type ExamStatus = "DRAFT" | "OPEN" | "CLOSED" | "FINISHED";
export type Semester = "SEMESTER_ONE" | "SEMESTER_TWO";
export type ExamParticipantStatus = "REGISTERED" | "PASSED" | "FAILED";

export interface ExamSummary {
  totalParticipants: number;
  pendingCount: number;
  passedCount: number;
  failedCount: number;
}

export interface Exam {
  examId: string;
  title: string;
  semester: Semester;
  year: number;
  location: string;
  examDate: string;
  registrationStart: string;
  registrationEnd: string;
  status: ExamStatus;
  summary?: ExamSummary;
}

export interface CreateExamPayload {
  title: string;
  semester: Semester;
  year: number;
  location: string;
  examDate: string;
  registrationStart: string;
  registrationEnd: string;
}

export interface UpdateExamPayload {
  title?: string;
  semester?: Semester;
  year?: number;
  location?: string;
  examDate?: string;
  registrationStart?: string;
  registrationEnd?: string;
  status?: ExamStatus;
}

export interface ExaminerSimple {
  karatekaId: string;
  name: string;
}

export interface KaratekaSimple {
  karatekaId: string;
  name: string;
  birthPlace: string;
  birthDate: string;
}

export interface DojoData {
  dojoId: string;
  dojoName: string;
}

export interface RegisterParticipantPayload {
  karatekaIds: string[];
}

export interface AssignExaminerPayload {
  examinerId: string;
  participantIds: string[];
}

export interface AssessParticipantPayload {
  status: ExamParticipantStatus;
  kihonScore: number;
  kataScore: number;
  kumiteScore: number;
  targetBelt?: string | null;
  note?: string | null;
}

export interface ExamParticipant {
  participantId: string;
  currentBelt: string;
  targetBelt: string | null;
  kihonScore: number | null;
  kataScore: number | null;
  kumiteScore: number | null;
  status: ExamParticipantStatus;
  note?: string | null;
  karateka: KaratekaSimple;
  dojo: DojoData;
  examiner?: ExaminerSimple | null;
  createdAt: string;
}

export interface ExamHistory {
  participantId: string;
  exam: {
    examId: string;
    title: string;
    examDate: string;
  };
  currentBelt: string;
  targetBelt: string | null;
  kihonScore: number | null;
  kataScore: number | null;
  kumiteScore: number | null;
  status: ExamParticipantStatus;
  note?: string | null;
  examiner?: ExaminerSimple | null;
  createdAt: string;
}

export interface GetAllExamResponse {
  status: string;
  message: string;
  data: {
    items: Exam[];
    pagination: PaginationData;
  };
}

export interface GetExamDetailResponse {
  status: string;
  message: string;
  data: Exam;
}

export interface GetExamParticipantsResponse {
  status: string;
  message: string;
  data: {
    items: ExamParticipant[];
    pagination: PaginationData;
  };
}

export interface AssessParticipantResponse {
  status: string;
  message: string;
  data: ExamParticipant;
}

export interface GetExamHistoryResponse {
  status: string;
  message: string;
  data: {
    items: ExamHistory[];
    pagination: PaginationData;
  };
}