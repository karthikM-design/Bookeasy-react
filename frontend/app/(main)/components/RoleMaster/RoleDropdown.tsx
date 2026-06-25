"use client";
import React, { useState, useEffect, useMemo } from "react";
import {
  Autocomplete,
  TextField,
  CircularProgress,
} from "@mui/material";
import debounce from "lodash.debounce";  // ✅ import
import { fetchWithToken } from "@/app/(main)/utils/fetchWithToken";
import { logToBackend } from "@/app/main/utils/logToBackend";
interface Role {
  RoleId: number;
  RoleName: string;
}
interface RoleResponse {
  roles: Role[];
  total: number;
}
const RoleDropdown = ({ value, onChange }: { value: number | null; onChange: (id: number | null) => void }) => {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  //Load roles based on search + page
  const loadRoles = async (searchValue = "", pageValue = 1) => {
    if (loading) return;
    setLoading(true);
    try {
      const res: RoleResponse = await fetchWithToken(
        `${API_URL}/api/roles/dropdown?search=${searchValue}&page=${pageValue}&limit=5`
      );
      setOptions((prev) =>
        pageValue === 1 ? res.roles : [...prev, ...res.roles]
      );
      setTotal(res.total);
    } catch (error) {
      console.error("Failed to load roles:", error);
         if (error instanceof Error) {
                  // send to backend log
                  logToBackend("error", error.message, error.stack);
                } else {
                  logToBackend("error", "Unknown error in fetchRoles", String(error));
                }
    } finally {
      setLoading(false);
    }
  };
  //✅Debounced search function
  const debouncedSearch = useMemo(
    () => debounce((query: string) => {
      setPage(1);
      loadRoles(query, 1);
    }, 100), // wait 500ms after user stops typing
    []
  );
  useEffect(() => {
    if (!open) {
      // Reset everything when dropdown closes
      setSearch("");
      setOptions([]);
      setPage(1);
      setTotal(0);
    }
  }, [open]);
  useEffect(() => {
    if (open) {
      debouncedSearch(search);
    }
  }, [search, open, debouncedSearch]);
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);
  // Scroll handling
  const handleScroll = (event: React.SyntheticEvent) => {
    if (loading) return;
    const listboxNode = event.currentTarget as HTMLElement;
    if (listboxNode.scrollTop + listboxNode.clientHeight >= listboxNode.scrollHeight - 1) {
      if (options.length < total) {
        const nextPage = page + 1;
        setPage(nextPage);
        loadRoles(search, nextPage);
      }
    }
  };
  const selectedOption = options.find((r) => r.RoleId === value) || null;
  return (
    <Autocomplete
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      options={options}
      value={selectedOption}
      onChange={(_, newValue) => onChange(newValue ? newValue.RoleId : null)}
      getOptionLabel={(option) => option.RoleName}
      isOptionEqualToValue={(option, val) => option.RoleId === val.RoleId}
      loading={loading}
      onInputChange={(_, val) => {
        setSearch(val);  // ✅ triggers debounce
      }}
      ListboxProps={{ onScroll: handleScroll }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Select Role"
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading ? <CircularProgress size={20} /> : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
    />
  );
};
export default RoleDropdown;



