import axiosInstance from "@/lib/axios";

export const getDashboardPusat = async () => {
  const response = await axiosInstance.get("/dashboard/pusat");

  return response.data;
};

export const getDashboardDojo = async () => {
  const response = await axiosInstance.get("/dashboard/dojo");

  return response.data;
};

