import { useEffect, useState } from "react";

//ui
import { Input } from "../ui/input";

export function SearchInput({
  search,
  setSearch,
}: {
  search?: string;
  setSearch: (search: string | undefined) => void;
}) {
  const [searchText, setSearchText] = useState(search ?? "");

  useEffect(() => {
    if (searchText === (search ?? "")) return;

    const timeoutId = window.setTimeout(() => {
      setSearch(searchText || undefined);
    }, 500);

    return () => window.clearTimeout(timeoutId);
  }, [search, searchText, setSearch]);

  return (
    <Input
      placeholder="Search..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      className="max-w-lg"
    />
  );
}
