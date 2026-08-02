import type { PaginationData } from "./pagination";

export type ExamStatus = "DRAFT" | "OPEN" | "CLOSED" | "FINISHED";

export type Semester = "SEMESTER_ONE" | "SEMESTER_TWO";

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

export interface ExamParticipant {
  participantId: string;
  currentBelt: string;
  kihonScor?: number;
  kataScore?: number;
  kumiteScore?: number;
  targetBelt: string | null;
  status: string;
  karateka: {
    karatekaId: string;
    name: string;
    birthPlace: string;
    birthDate: string;
  };
  dojo: {
    dojoId: string;
    dojoName: string;
  };
}

export interface AssessParticipantPayload {
  kihonScore: number;
  kataScore: number;
  kumiteScore: number;
  status: "PASSED" | "FAILED";
  targetBelt?: string;
}

export interface GetExamParticipantsResponse {
  status: string;
  message: string;
  data: {
    items: ExamParticipant[];
    pagination: PaginationData;
  };
}

export interface ExamHistory {
  participantId: string;
  exam: {
    examId: string;
    title: string;
    examDate: string;
  };
  currentBelt: string;
  kihonScore?: number;
  kataScore?: number;
  kumiteScore?: number;
  targetBelt: string | null;
  status: string;
  createdAt: string;
}

export interface GetExamHistoryResponse {
  status: string;
  message: string;
  data: {
    items: ExamHistory[];
    pagination: PaginationData;
  };
}
