import type { PaginationData } from "./pagination";

export type Role = "admin-pengcab" | "admin-dojo";

export interface User {
  userId: string;
  name: string;
  username: string;
  email: string;
  role: "admin-pengcab" | "admin-dojo";
  dojo?: {
    dojoId: string;
    dojoName: string;
  };
}

export interface GetAllUserResponse {
  status: string;
  message: string;
  data: {
    items: User[];
    pagination: PaginationData;
  };
}

export interface UpdateProfilePayload {
  name?: string;
  username?: string;
  email?: string;
}

export interface ResetUserPasswordPayload {
  newPassword: string;
}
