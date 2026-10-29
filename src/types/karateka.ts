import type { PaginationData } from "./pagination";

export type Gender = "MALE" | "FEMALE";

export type Status = "ACTIVE" | "INACTIVE" | "PENDING" | "REJECTED";

export type Role = "COACH" | "MEMBER";

export type Belt =
  | "WHITE_KYU_10"
  | "WHITE_KYU_9"
  | "YELLOW_KYU_8"
  | "YELLOW_KYU_7"
  | "GREEN_KYU_6"
  | "BLUE_KYU_5"
  | "BLUE_KYU_4"
  | "BROWN_KYU_3"
  | "BROWN_KYU_2"
  | "BROWN_KYU_1"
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
  nik: string;
  photoUrl?: string;
  gender: Gender;
  birthPlace: string;
  birthDate: string;
  address: string;
  numberPhone?: string;
  occupation?: string;
  parentName?: string;
  belt: Belt;
  mshNumber?: string;
  status: Status;
  joinedAt: string;
  familyCardUrl?: string;
  beltCertificateUrl?: string;
  rejectionReason?: string;

  dojo: {
    dojoId: string;
    dojoName: string;
  };
  user: {
    username: string;
    email: string;
    role: Role;
  };

  createdAt: string;
  updatedAt: string;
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
  nik: string;
  gender: Gender;
  birthPlace: string;
  birthDate: string; // ISO string / datetime
  address: string;
  email: string;
  otp: string;
  numberPhone?: string;
  occupation?: string;
  parentName?: string;
  belt?: Belt;
  mshNumber?: string;
  role?: Role;
  joinedAt?: string; // ISO string / datetime

  // Files
  photo?: File;
  familyCard: File; // Wajib di endpoint
  beltCertificate?: File;
}

export interface UpdateKaratekaRequest {
  name?: string;
  nik?: string;
  gender?: Gender;
  birthPlace?: string;
  birthDate?: string;
  address?: string;
  numberPhone?: string;
  occupation?: string;
  parentName?: string;
  belt?: Belt;
  mshNumber?: string;
  role?: Role;
  joinedAt?: string;

  // Files
  photo?: File;
  familyCard?: File;
  beltCertificate?: File;
}

export interface UpdateKaratekaStatus {
  status: Status;
  rejectionReason?: string | null;
}
