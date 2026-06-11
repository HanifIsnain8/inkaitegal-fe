export type Role = "admin-pusat" | "admin-dojo";

export interface User {
  userId: string;
  name: string;
  username: string;
  role: "admin-pusat" | "admin-dojo";
  dojo?: {
    dojoId: string;
    dojoName: string;
  };
}
