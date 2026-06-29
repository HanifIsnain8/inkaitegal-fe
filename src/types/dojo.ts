import type { PaginationData } from "./pagination";

export interface Dojo {
  dojoId: string;
  dojoName: string;
  location: string;
  numberPhone: string;
  trainingInfo: string | null;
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
  trainingInfo: string | null;
}
