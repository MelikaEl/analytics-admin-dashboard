import type { User, UserRole } from "./user.types";

export type GetUsersResponse = User[];

export interface UsersParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: "asc" | "desc";
  role?: UserRole;
  search?: string; //e.target.value on an <input> is always a string, even with type="number". Typing 123 gives you "123"
}
