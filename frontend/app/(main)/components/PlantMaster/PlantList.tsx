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
import { Plant } from "../../types/plant";
import debounce from "lodash.debounce";   // ✅ import debounce

interface PlantListProps {
  plants?: Plant[];
  onEdit: (plant: Plant) => void;
  onDelete: (plant: Plant) => void;
  page: number;
  limit: number;
  total: number;
  setPage: (p: number) => void;
  setLimit: (l: number) => void;
  sortField: keyof Plant;
  sortDirection: "asc" | "desc";
  setSortField: (f: keyof Plant) => void;
  setSortDirection: (d: "asc" | "desc") => void;
  search: string;
  onSearchChange: (value: string) => void;
  rowsPerPage: number;
  totalCount: number;
}

const PlantList: React.FC<PlantListProps> = ({
  plants = [],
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
  const handleSort = (field: keyof Plant) => {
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
          label="Search Plant"
          variant="outlined"
          size="small"
          defaultValue={search}
          onChange={(e) => debouncedSearch(e.target.value)} // ✅ debounce used here
        />
      </Box>

      <TableContainer component={Paper} sx={{ maxWidth: "100%", overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow >
              <TableCell sortDirection={sortField === "CompanyName" ? sortDirection : false}>
                <TableSortLabel
                  active={sortField === "CompanyName"}
                  direction={sortField === "CompanyName" ? sortDirection : "asc"}
                  onClick={() => handleSort("CompanyName")}
                >
                  Company Name
                </TableSortLabel>
              </TableCell>
              <TableCell sortDirection={sortField === "PlantCode" ? sortDirection : false}>
                <TableSortLabel
                  active={sortField === "PlantCode"}
                  direction={sortField === "PlantCode" ? sortDirection : "asc"}
                  onClick={() => handleSort("PlantCode")}
                >
                  Plant Code
                </TableSortLabel>
              </TableCell>
              <TableCell sortDirection={sortField === "PlantName" ? sortDirection : false}>
                <TableSortLabel
                  active={sortField === "PlantName"}
                  direction={sortField === "PlantName" ? sortDirection : "asc"}
                  onClick={() => handleSort("PlantName")}
                >
                  Plant Name
                </TableSortLabel>
              </TableCell>
              <TableCell>Edit</TableCell>
              <TableCell>Delete</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {plants.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  No data available
                </TableCell>
              </TableRow>
            ) : (
              plants.map((plant) => (
                <TableRow key={plant.PlantCode}>
                  <TableCell>{plant.CompanyName}</TableCell>
                  <TableCell>{plant.PlantCode}</TableCell>
                  <TableCell>{plant.PlantName}</TableCell>
                <TableCell>
                                    <IconButton aria-label="delete" onClick={() => onEdit(plant)}>
                                      <Edit sx={(theme) => ({color:theme.palette.primary.main})} />
                                    </IconButton>
                                 
                                  </TableCell>
                
                
                                <TableCell>
                                                    <IconButton aria-label="delete"  onClick={() => onDelete(plant)}>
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

export default PlantList;
