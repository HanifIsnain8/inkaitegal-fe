import type { PaginationData } from "./pagination";

export type Role = "admin-pusat" | "admin-dojo";

export interface User {
  userId: string;
  name: string;
  username: string;
  email: string;
  role: "admin-pusat" | "admin-dojo";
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
