import type { UserRole } from "@/features/users";
import { useSearchParams } from "react-router-dom";

export function useParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 10;

  const sortBy = searchParams.get("sortBy") || undefined;
  const order = (searchParams.get("order") as "asc" | "desc") || undefined;

  const role = (searchParams.get("role") as UserRole) || undefined;

  const search = searchParams.get("search") || undefined;

  const setPage = (newPage: number) => {
    setSearchParams((prev) => {
      prev.set("page", String(newPage));
      return prev;
    });
  };

  const setLimit = (newLimit: string) => {
    setSearchParams((prev) => {
      prev.set("limit", newLimit);
      prev.set("page", "1");
      return prev;
    });
  };

  const setSort = (newSort?: string, newOrder?: string) => {
    setSearchParams((prev) => {
      if (newSort && newOrder) {
        prev.set("sortBy", newSort);
        prev.set("order", newOrder);
      } else {
        prev.delete("sortBy");
        prev.delete("order");
      }
      prev.set("page", "1");
      return prev;
    });
  };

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

  const setSearch = (newSearch?: string) => {
    setSearchParams((prev) => {
      if (newSearch) {
        prev.set("search", newSearch);
      } else {
        prev.delete("search");
      }
      prev.set("page", "1");
      return prev;
    });
  };

  return {
    page,
    limit,
    sortBy,
    order,
    role,
    search,
    setPage,
    setLimit,
    setSort,
    setRole,
    setSearch,
  };
}
