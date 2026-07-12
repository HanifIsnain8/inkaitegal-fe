import type { PaginationData } from "./pagination";

export interface Coach {
  karatekaId: string;
  name: string;
  role: string;
  belt: string;
}

export interface Training {
  trainingId: string;
  title: string;
  trainingStart: string;
  trainingEnd: string;
  coaches: Coach[];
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
  coachIds: string[];
}

export interface UpdateTrainingRequest {
  title?: string;
  trainingStart?: string;
  trainingEnd?: string;
  coachIds?: string[];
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
