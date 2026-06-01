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
    role: "ADMIN_PUSAT" | "ADMIN_DOJO";
    dojoId?: string;
  };
  access_token: string;
}