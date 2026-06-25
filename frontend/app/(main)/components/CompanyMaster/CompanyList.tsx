"use client";

import React, { useMemo,useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  Typography,
  Box,
  IconButton,
  TableSortLabel
} from "@mui/material";
import { ArrowBackIos, ArrowForwardIos , Edit, DeleteForever} from "@mui/icons-material";
import { Company } from "../../types/company";
import debounce from "lodash.debounce";   // ✅ import debounce

interface CompanyListProps {
  companys?: Company[];
  onEdit: (role: Company) => void;
  onDelete: (role: Company) => void;
  page: number;
  limit: number;
  total: number;
  setPage: (p: number) => void;
  setLimit: (l: number) => void;
  sortField: keyof Company;
  sortDirection: "asc" | "desc";
  setSortField: (f: keyof Company) => void;
  setSortDirection: (d: "asc" | "desc") => void;
  search: string;
  onSearchChange: (value: string) => void;
  rowsPerPage: number;
  totalCount: number;
}

const CompanyList: React.FC<CompanyListProps> = ({
  companys = [],
  onEdit,
  onDelete,
  page,
  limit,
  total,
  setPage,
  setLimit,
  sortField,
  sortDirection,
  setSortField,
  setSortDirection,
  search,
  onSearchChange,
  rowsPerPage,
  totalCount,
}) => {
  const handleSort = (field: keyof Company) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // ✅ Debounced search callback
  const debouncedSearch = useMemo(
    () =>
      debounce((val: string) => {
        onSearchChange(val);
        setPage(1); // reset to first page
      }, 100),
    [onSearchChange, setPage]
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  return (
    <>
      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="flex-end"
        alignItems={{ xs: "stretch", sm: "center" }}
        mb={1}
        gap={1}
      >
        <TextField
          label="Search Company"
          variant="outlined"
          size="small"
          defaultValue={search}
          onChange={(e) => debouncedSearch(e.target.value)} // ✅ debounce used here
        />
      </Box>

      <TableContainer component={Paper} sx={{ maxWidth: "100%", overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sortDirection={sortField === "CompanyName" ? sortDirection : false}>
                <TableSortLabel
                  active={sortField === "CompanyName"}
                  direction={sortField === "CompanyName" ? sortDirection : "asc"}
                  onClick={() => handleSort("CompanyName")}
                >
                  Company Name
                </TableSortLabel>
              </TableCell>
              <TableCell>Edit</TableCell>
              <TableCell>Delete</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {companys.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  No data available
                </TableCell>
              </TableRow>
            ) : (
              companys.map((company) => (
                <TableRow key={company.Id}>
                  <TableCell>{company.CompanyName}</TableCell>
  
<TableCell>
                    <IconButton aria-label="delete" onClick={() => onEdit(company)}>
                      <Edit sx={(theme) => ({color:theme.palette.primary.main})} />
                    </IconButton>
                 
                  </TableCell>


                <TableCell>
                                    <IconButton aria-label="delete"  onClick={() => onDelete(company)}>
                                      <DeleteForever sx={(theme) => ({color:theme.palette.error.main})}  />
                                    </IconButton>
                               
                                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination footer */}
      <Box
        mt={2}
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems="center"
        gap={1}
      >
        <Typography variant="body2">
          {totalCount === 0
            ? "Showing 0 of 0 entries"
            : `Showing ${(page - 1) * limit + 1}–${Math.min(
                page * limit,
                totalCount
              )} of ${totalCount}`}
        </Typography>

        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="body2">Rows per page:</Typography>
          <TextField
            select
            value={limit}
            onChange={(e) => {
              setLimit(parseInt(e.target.value));
              setPage(1); // reset to first page
            }}
            size="small"
            SelectProps={{ native: true }}
          >
            {[5, 10, 25].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </TextField>

          <IconButton
            onClick={() => setPage(Math.max(page - 1, 1))}
            disabled={page === 1}
            size="small"
          >
            <ArrowBackIos fontSize="small" />
          </IconButton>
          <IconButton
            onClick={() => setPage(Math.min(page + 1, Math.ceil(totalCount / limit)))}
            disabled={page >= Math.ceil(totalCount / limit)}
            size="small"
          >
            <ArrowForwardIos fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </>
  );
};

export default CompanyList;
