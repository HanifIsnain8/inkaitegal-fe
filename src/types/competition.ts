import type { PaginationData } from "./pagination";

export type CompetitionLevel =
  | "DISTRICT"
  | "CITY"
  | "PROVINCE"
  | "NATIONAL"
  | "INTERNATIONAL";

export type CompetitionCategory = "KATA" | "KUMITE";

export type CompetitionAchievement =
  | "WINNER"
  | "RUNNER_UP"
  | "THIRD_PLACE"
  | "NONE";

export type CompetitionStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface Competition {
  competitionId: string;
  competitionName: string;
  level: CompetitionLevel;
  category: CompetitionCategory;
  achievement: CompetitionAchievement;
  competitionDate: string;
  proofUrl: string;
  status: CompetitionStatus;
  rejectionReason?: string | null;
  karateka: {
    karatekaId: string;
    name: string;
  };
  dojo: {
    dojoId: string;
    dojoName: string;
  };
}

export interface GetAllCompetitionResponse {
  status: string;
  message: string;
  data: {
    items: Competition[];
    pagination: PaginationData;
  };
}

export interface CreateCompetitionRequest {
  competitionName: string;
  level: CompetitionLevel;
  category: CompetitionCategory;
  achievement: CompetitionAchievement;
  competitionDate: string;
  karatekaId: string;
  proof: File;
}

export interface UpdateCompetitionRequest {
  competitionName?: string;
  level?: CompetitionLevel;
  category?: CompetitionCategory;
  achievement?: CompetitionAchievement;
  competitionDate?: string;
  proof?: File;
}

export interface UpdateCompetitionStatus {
  status: CompetitionStatus;
  rejectionReason?: string | null;
}