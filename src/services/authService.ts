import axiosInstance from "@/lib/axios";

import type {
  ForgotPasswordPayload,
  LoginRequest,
  LoginResponse,
  ResetPasswordPayload,
  ChangeEmailPayload,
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

export const sendOtpEmail = async (email: string) => {
  const response = await axiosInstance.post("/auth/send-otp", {
    email,
  });

  return response.data;
};

export const verifyOtpEmail = async (email: string, otp: string) => {
  const response = await axiosInstance.post("/auth/verify-otp", { email, otp });

  return response.data;
};

export const verifyEmail = async (token: string) => {
  const response = await axiosInstance.post("/auth/verify-email", null, {
    params: {
      token,
    },
  });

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

export const ChangeEmail = async (payload: ChangeEmailPayload) => {
  const response = await axiosInstance.post("/auth/change-email", payload);
  return response.data;
};

export const verifyChangeEmail = async (token: string) => {
  const response = await axiosInstance.post("/auth/verify-change-email", null, {
    params: {
      token,
    },
  });
  return response.data;
};
