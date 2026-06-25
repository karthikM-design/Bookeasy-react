"use client";
import React, { useState, useEffect, useMemo } from "react";
import { Autocomplete, TextField, CircularProgress } from "@mui/material";
import debounce from "lodash.debounce";
import { fetchWithToken } from "@/app/(main)/utils/fetchWithToken";
import { logToBackend } from "@/app/(main)/utils/logToBackend";

interface Company {
  Id: number;
  CompanyCode: string;
  CompanyName: string;
}

interface CompanyResponse {
  company: Company[];
  total: number;
}

const CompanyDropdown = ({
  value, // ← company code
  onChange,
}: {
  value: string | null;
  onChange: (id: string | null) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [selectedCompanyObj, setSelectedCompanyObj] = useState<Company | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // ✅ Fetch companies
  const loadCompanies = async (searchValue = "", pageValue = 1) => {
    if (loading) return;
    setLoading(true);
    try {
      const res: CompanyResponse = await fetchWithToken(
        `${API_URL}/api/plants/Companydropdown?search=${searchValue}&page=${pageValue}&limit=5`
      );

      setOptions((prev) =>
        pageValue === 1 ? res.company : [...prev, ...res.company]
      );
      setTotal(res.total);
    } catch (error) {
      console.error("Failed to load companies:", error);
      if (error instanceof Error)
        logToBackend("error", error.message, error.stack);
      else
        logToBackend("error", "Unknown error in fetchCompanies", String(error));
    } finally {
      setLoading(false);
    }
  };

  // ✅ Debounced search
  const debouncedSearch = useMemo(
    () =>
      debounce((query: string) => {
        setPage(1);
        loadCompanies(query, 1);
      }, 300),
    []
  );

  useEffect(() => {
    if (!open) {
      setSearch("");
      setOptions([]);
      setPage(1);
      setTotal(0);
    }
  }, [open]);

  useEffect(() => {
    if (open) debouncedSearch(search);
  }, [search, open, debouncedSearch]);

  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  // ✅ Scroll pagination
  const handleScroll = (event: React.SyntheticEvent) => {
    if (loading) return;
    const listboxNode = event.currentTarget as HTMLElement;
    if (
      listboxNode.scrollTop + listboxNode.clientHeight >=
      listboxNode.scrollHeight - 1
    ) {
      if (options.length < total) {
        const nextPage = page + 1;
        setPage(nextPage);
        loadCompanies(search, nextPage);
      }
    }
  };

  // ✅ Whenever `value` changes, ensure selected object is updated
  useEffect(() => {
    if (!value) {
      setSelectedCompanyObj(null);
      return;
    }

    const existing = options.find((r) => r.CompanyCode === value);
    if (existing) {
      setSelectedCompanyObj(existing);
    } else {
      // fetch single company by code if not loaded
      (async () => {
        try {
          const res: CompanyResponse = await fetchWithToken(
            `${API_URL}/api/plants/Companydropdown?id=${value}`
          );
          if (res.company?.length) {
            const company = res.company[0];
            setSelectedCompanyObj(company);
            setOptions((prev) =>
              prev.find((r) => r.CompanyCode === company.CompanyCode)
                ? prev
                : [...prev, company]
            );
          }
        } catch (error) {
          console.error("Failed to load selected company:", error);
        }
      })();
    }
  }, [value]);

  return (
    <Autocomplete
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      options={options}
      value={selectedCompanyObj}
      onChange={(_, newValue) => {
        setSelectedCompanyObj(newValue);
        onChange(newValue?.CompanyCode || null);
      }}
      getOptionLabel={(option) => option.CompanyName}
      isOptionEqualToValue={(option, val) => option.Id === val?.Id}
      loading={loading}
      onInputChange={(_, val) => setSearch(val)}
      ListboxProps={{ onScroll: handleScroll }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Select Company"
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

export default CompanyDropdown;
