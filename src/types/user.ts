import type { DojoStatus } from "./dojo";
import type { Belt, Status } from "./karateka";
import type { PaginationData } from "./pagination";

export type Role = "ADMIN_PENGCAB" | "ADMIN_DOJO" | "COACH" | "MEMBER";

export interface User {
  userId: string;
  username: string;
  email: string;
  role: Role;

  dojo?: {
    dojoId: string;
    dojoName: string;
    dojoStatus: DojoStatus;
    rejectionReason?: string | null;
  };

  karateka?: {
    karatekaId: string;
    name: string;
    belt: Belt;
    photoUrl?: string | null;
    dojo?: {
      dojoId: string;
      dojoName: string;
    };
    status: Status;
    rejectionReason?: string | null;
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
  username?: string;
  email?: string;
}

export interface ResetUserPasswordPayload {
  newPassword: string;
}
