import axiosInstance from "@/lib/axios";

export const getDashboardPusat = async () => {
  const response = await axiosInstance.get("/dashboard/pusat");

  return response.data;
};

export const getDashboardDojo = async () => {
  const response = await axiosInstance.get("/dashboard/dojo");

  return response.data;
};

export const getAttendanceTrend = async (
  month: number,
  year: number,
  dojoId?: string,
) => {
  const response = await axiosInstance.get("/dashboard/attendance-trend", {
    params: {
      month,
      year,
      dojoId,
    },
  });

  return response.data;
};

export const getLastAchievement = async (dojoId?: string) => {
  const response = await axiosInstance.get("/dashboard/last-achievement", {
    params: {
      dojoId,
    },
  });

  return response.data;
};

export const getLastMember = async (dojoId?: string) => {
  const response = await axiosInstance.get("/dashboard/last-member", {
    params: {
      dojoId,
    },
  });

  return response.data;
}

export const getLastNews = async () => {
  const response = await axiosInstance.get("/dashboard/last-news");

  return response.data;
};

export const getTodayTrainings = async() =>{
  const response = await axiosInstance.get("/dashboard/today-trainings");
  return response.data;
}
