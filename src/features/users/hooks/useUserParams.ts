import type { UserRole } from "@/features/users";
import { useSearchParams } from "react-router-dom";

export function useUserParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const role = (searchParams.get("role") as UserRole) || undefined;

  const setRole = (newRole?: string) => {
    setSearchParams((prev) => {
      if (newRole) {
        prev.set("role", newRole);
      } else {
        prev.delete("role");
      }
      prev.set("page", "1");
      return prev;
    });
  };

  return {
    role,
    setRole,
  };
}
