import type { PaginationData } from "./pagination";

export type Gender = "MALE" | "FEMALE";

export type Status = "ACTIVE" | "INACTIVE";

export type Role = "STUDENT" | "INSTRUCTOR";

export type Belt =
  | "WHITE"
  | "YELLOW_ONE"
  | "YELLOW_TWO"
  | "GREEN"
  | "BLUE_ONE"
  | "BLUE_TWO"
  | "BROWN_ONE"
  | "BROWN_TWO"
  | "BROWN_THREE"
  | "BLACK_ONE"
  | "BLACK_TWO"
  | "BLACK_THREE";

export interface Karateka {
  karatekaId: string;
  name: string;
  gender: Gender;
  birthDate: string;
  address: string;
  numberPhone: string;
  parentName: string;
  parentPhone: string;
  belt: Belt;
  status: Status;
  role: Role;
  joinedAt: string;

  dojo: {
    dojoId: string;
    dojoName: string;
  };
}

export interface InstructorOption {
  karatekaId: string;
  name: string;
}

export interface GetAllKaratekaResponse {
  status: string;
  message: string;
  data: {
    items: Karateka[];
    pagination: PaginationData;
  };
}

export interface CreateKaratekaRequest {
  name: string;
  gender: Gender;
  birthDate: string;
  address: string;
  numberPhone: string;
  parentName: string;
  parentPhone: string;
  belt: Belt;
  role: Role;
}

export interface UpdateKaratekaRequest {
  name: string;
  gender: Gender;
  birthDate: string;
  address: string;
  numberPhone: string;
  parentName: string;
  parentPhone: string;
  belt: Belt;
  role: Role;
}
