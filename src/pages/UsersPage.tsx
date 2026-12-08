import { useEffect, useState } from "react";

// ui
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// users
import { FilterDropdown, userTableColumns, useUsers } from "@/features/users";

//shared
import { DataTablePagination } from "@/components/shared";

//hooks
import { useParams } from "@/hooks";

//icon
import { X } from "lucide-react";

function UsersPage() {
  const {
    page,
    limit,
    order,
    sortBy,
    role,
    search,
    setPage,
    setLimit,
    setSort,
    setRole,
    setSearch,
  } = useParams();

  const [searchText, setSearchText] = useState(search ?? "");

  useEffect(() => {
    setSearchText(search ?? "");
  }, [search]);

  useEffect(() => {
    if (searchText === (search ?? "")) return;

    const timeoutId = window.setTimeout(() => {
      setSearch(searchText || undefined);
    }, 500);

    return () => window.clearTimeout(timeoutId);
  }, [search, searchText, setSearch]);

  const { data: users, isLoading } = useUsers({ page, limit, order, sortBy, role, search });

  const isLastPage = (users?.length ?? 0) < limit;

  return (
    <>
      <div className="pb-4 flex justify-between">
        <Input
          placeholder="Search..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="max-w-lg"
        />
        <div className="flex justify-end gap-1">
          <FilterDropdown {...{ role, setRole }} />
          {role && (
            <Button onClick={() => setRole(undefined)} variant="destructive">
              <X />
            </Button>
          )}
        </div>
      </div>

      <DataTable
        columns={userTableColumns}
        data={users || []}
        isLoading={isLoading}
        {...{ order, sortBy, setSort }}
      />
      <DataTablePagination {...{ page, isLastPage, setPage, setLimit }} />
    </>
  );
}

export default UsersPage;
