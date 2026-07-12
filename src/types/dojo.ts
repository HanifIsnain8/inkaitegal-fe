import type { PaginationData } from "./pagination";

export type DojoStatus = "ACTIVE" | "INACTIVE";

export interface Dojo {
  dojoId: string;
  dojoName: string;
  location: string;
  numberPhone: string;
  description: string | null;
  trainingInfo: string | null;
  dojoStatus: DojoStatus;
  totalMembers: number | null;
}

export interface GetAllDojoResponse {
  status: string;
  message: string;
  data: {
    items: Dojo[];
    pagination: PaginationData;
  };
}

export interface CreateDojoPayload {
  dojoName: string;
  username: string;
  password: string;
  location: string;
  email: string;
  numberPhone: string;
}

export interface updateDojoPayload {
  dojoName: string | null;
  location: string | null;
  numberPhone: string | null;
  description: string | null;
  trainingInfo: string | null;
}
