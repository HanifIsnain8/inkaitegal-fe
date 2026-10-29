import axiosInstance from "@/lib/axios";

export const createAttendances = async (
  trainingId: string,
  karatekaIds: string[],
) => {
  const response = await axiosInstance.post(
    `/trainings/${trainingId}/attendances`,
    {
      karatekaIds,
    },
  );

  return response.data;
};

export const getAttendancesByTrainingId = async (trainingId: string) => {
  const response = await axiosInstance.get(
    `/trainings/${trainingId}/attendances`,
  );

  return response.data;
};

export const updateAttendances = async (
  trainingId: string,
  attendances: {
    attendanceId: string;
    status: number;
  }[],
) => {
  const response = await axiosInstance.patch(
    `/trainings/${trainingId}/attendances`,
    {
      attendances,
    },
  );

  return response.data;
};

export const updateParticipants = async (
  trainingId: string,
  karatekaIds: string[],
) => {
  const response = await axiosInstance.put(
    `/trainings/${trainingId}/participants`,
    {
      karatekaIds,
    },
  );

  return response.data;
};

export const getAttendanceRecap = async (
  dojoId: string,
  month: number,
  year: number,
) => {
  const response = await axiosInstance.get(
    `/dojo/${dojoId}/attendance-recap`,
    {
      params: {
        month,
        year,
      },
    },
  );

  return response.data;
};

export const getAttendanceRecapAi = async (
  dojoId: string,
) => {
  const response = await axiosInstance.get(
    `/dojo/${dojoId}/attendance-recap-ai`
  );

  return response.data;
};
