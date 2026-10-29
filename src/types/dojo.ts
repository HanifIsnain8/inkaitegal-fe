import type { PaginationData } from "./pagination";

export type DojoStatus = "ACTIVE" | "INACTIVE" | "PENDING" | "REJECTED";

export interface Dojo {
  dojoId: string;
  dojoName: string;
  description: string | null;
  address: string | null;
  mapUrl: string | null;
  numberPhone: string | null;
  trainingInfo: string[];
  dojoStatus: DojoStatus;
  isRegistrationOpen: boolean;
  totalMembers: number | null;
  createdAt: string;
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
  email: string;
  otp: string;
  address?: string;
  mapUrl?: string;
  numberPhone: string;
  trainingInfo: string[];
  description?: string;
  isRegistrationOpen: boolean;
}

export interface UpdateDojoPayload {
  dojoName?: string;
  address?: string;
  mapUrl?: string;
  numberPhone?: string;
  trainingInfo?: string[];
  description?: string;
  isRegistrationOpen?: boolean;
}