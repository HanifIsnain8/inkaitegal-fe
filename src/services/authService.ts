import axiosInstance from "@/lib/axios";

import type {
  ForgotPasswordPayload,
  LoginRequest,
  LoginResponse,
  ResetPasswordPayload,
} from "@/types/auth";

export const loginService = async (
  payload: LoginRequest,
): Promise<LoginResponse> => {
  const response = await axiosInstance.post<LoginResponse>(
    "/auth/login",
    payload,
  );

  return response.data;
};

export const forgotPassword = async (data: ForgotPasswordPayload) => {
  const response = await axiosInstance.post("/auth/forgot-password", data);

  return response.data;
};

export const resetPassword = async (data: ResetPasswordPayload) => {
  const response = await axiosInstance.post("/auth/reset-password", data);

  return response.data;
};
