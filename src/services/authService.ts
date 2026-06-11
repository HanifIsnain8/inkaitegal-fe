import axiosInstance from "@/lib/axios";

import type { LoginRequest, LoginResponse } from "@/types/auth";

export const loginService = async (
  payload: LoginRequest,
): Promise<LoginResponse> => {
  const response = await axiosInstance.post<LoginResponse>(
    "/auth/login",
    payload,
  );

  return response.data;
};

