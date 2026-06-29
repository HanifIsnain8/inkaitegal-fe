import type { PaginationData } from "./pagination";

export interface Training {
  trainingId: string;
  title: string;
  trainingStart: string;
  trainingEnd: string;
  instructor: {
    karatekaId: string;
    name: string;
    role: string;
    belt: string;
  };
  dojo: {
    dojoId: string;
    dojoName: string;
  };
  createdAt: string;
}

export interface GetTrainingResponse {
  status: string;
  message: string;
  data: {
    items: Training[];
    pagination: PaginationData;
  };
}

export interface CreateTrainingRequest {
  title: string;
  trainingStart: string;
  trainingEnd: string;
  instructorId: string;
}

export interface UpdateTrainingRequest {
  title: string;
  trainingStart: string;
  trainingEnd: string;
  instructorId: string;
}

export interface TrainingLed {
  trainingId: string;
  title: string;
  trainingStart: string;
  trainingEnd: string;
  dojo: {
    dojoId: string;
    dojoName: string;
  };
  participantCount: number;
}
