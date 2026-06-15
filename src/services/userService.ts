import axiosInstance from "@/lib/axios";
import type { GetAllUserResponse } from "@/types/user";

export const getAllUser = async (page = 1, limit = 10) => {
  const response = await axiosInstance.get<GetAllUserResponse>("/user",{
    params: {
      page,
      limit,
    },
  });

  return response.data;
};

export const getProfile = async () => {
  const response = await axiosInstance.get("/user/profile");

  return response.data;
};

export const changePassword = async (data: {
  oldPassword: string;
  newPassword: string;
}) => {
  const response = await axiosInstance.patch("/user/change-password", data);

  return response.data;
};

export const resetPassword = async (userId: string) => {
  const response = await axiosInstance.patch(`/user/reset-password/${userId}`);

  return response.data;
};
