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
  data: Training[];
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
