import axiosInstance from "@/lib/axios";

export const getAllUser = async () => {
  const response = await axiosInstance.get("/user");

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
