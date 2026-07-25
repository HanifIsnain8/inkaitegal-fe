export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  status: string;
  message: string;
  data: {
    userId: string;
    name: string;
    username: string;
    email: string;
    role: "ADMIN_PENGCAB" | "ADMIN_DOJO";
    dojo?: {
      dojoId: string;
      dojoName: string;
    };
  };
  access_token: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  newPassword: string;
}