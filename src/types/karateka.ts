import type { PaginationData } from "./pagination";

export type Gender = "MALE" | "FEMALE";

export type Status = "ACTIVE" | "INACTIVE";

export type Role = "COACH" | "MEMBER";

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
  | "BLACK_THREE"
  | "BLACK_FOUR"
  | "BLACK_FIVE"
  | "BLACK_SIX"
  | "BLACK_SEVEN"
  | "BLACK_EIGHT"
  | "BLACK_NINE"
  | "BLACK_TEN";

export interface Karateka {
  karatekaId: string;
  name: string;
  photoUrl?: string;
  gender: Gender;
  birthPlace: string;
  birthDate: string;
  address: string;
  numberPhone: string;
  parentName: string;
  parentPhone: string;
  belt: Belt;
  mshNumber?: string;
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
  birthPlace: string;
  birthDate: string;
  address: string;
  numberPhone?: string;
  parentName?: string;
  parentPhone?: string;
  belt: Belt;
  mshNumber?: string;
  role: Role;
  joinedAt?: string;
  photo?: File;
}

export interface UpdateKaratekaRequest {
  name?: string;
  gender?: Gender;
  birthPlace?: string;
  birthDate?: string;
  address?: string;
  numberPhone?: string;
  parentName?: string;
  parentPhone?: string;
  belt?: Belt;
  mshNumber?: string;
  role?: Role;
  joinedAt?: string;
  photo?: File;
}
