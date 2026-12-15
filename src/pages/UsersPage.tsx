// ui
import { DataTable } from "@/components/ui/data-table";

// users
import { FilterDropdown, userTableColumns, useUserParams, useUsers } from "@/features/users";

//shared
import { DataTablePagination, SearchInput } from "@/components/shared";

//hooks
import { useTableParams } from "@/hooks";

function UsersPage() {
  const { page, limit, order, sortBy, search, setPage, setLimit, setSort, setSearch } =
    useTableParams();

  const { role, setRole } = useUserParams();

  const { data: users, isLoading } = useUsers({ page, limit, order, sortBy, role, search });

  const isLastPage = (users?.length ?? 0) < limit;

  return (
    <>
      <div className="pb-4 flex justify-between">
        <SearchInput {...{ search, setSearch }} />
        <FilterDropdown {...{ role, setRole }} />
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
