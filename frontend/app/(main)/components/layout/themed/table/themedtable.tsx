"use client";
import React, { useState, useMemo } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TextField,
    TablePagination,
    Typography,
    Stack,
    Grid, useTheme,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { tableCellClasses } from "@mui/material/TableCell";
import { Pagetitle } from "@/components/utils/pagetitle"
//theme modes
// -------------------- Styled Components --------------------
const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.mode === "dark"
            ? "rgba(255,255,255,0.2)"
            :  "#F7FAFC",
        color: theme.palette.mode ==="dark" ? "#F7FAFC" : theme.palette.text.primary,
        fontSize: 15,
        fontWeight: 600,    
        borderBottom: theme.palette.mode === "dark"
            ? "1px solid rgba(255,255,255,0.2)"
            : "1px solid #e5eaef",
               // First <th> in the row
    "&:first-of-type": {
      borderTopLeftRadius: 12,
      borderBottomLeftRadius: 0,
      paddingLeft: theme.spacing(2),
    },
    // Last <th> in the row
    "&:last-of-type": {
      borderTopRightRadius: 12,
      borderBottomRightRadius: 0,
      paddingRight: theme.spacing(2),
    },
    },

    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
        fontWeight:500,
    },
}));
const StyledTableRow = styled(TableRow)(({ theme }) => ({
    // "&:nth-of-type(odd)": {
    //     backgroundColor: theme.palette.action.hover,
    // },
    "&:last-child td, &:last-child th": {
        border: 0,
    },
}));
const StyledTableWrapper = styled(Paper)(({ theme }) => ({
    width: "100%",
    height: "auto",
    backgroundColor: "transparent",
    borderRadius: "12px",
    boxShadow: "none",
    border: theme.palette.mode === "dark"
        ? "1px solid rgba(255,255,255,0.2)"
        : "1px solid #e5eaef",
}))
//-------------------- Component Props --------------------
interface Column {
    id: string;
    label: string;
    render?: (row: any) => React.ReactNode;
}
interface ThemedTableProps {
    columns: Column[];
    rows: any[]; // array of objects
    searchFields?: string[]; // which fields to search/filter
}
export default function ThemedTable({ columns, rows, searchFields }: ThemedTableProps) {
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    // -------------------- Filter Rows --------------------
    const filteredRows = useMemo(() => {
        if (!search || !searchFields?.length) return rows;
        return rows.filter((row) =>
            searchFields.some((field) =>
                row[field]?.toString().toLowerCase().includes(search.toLowerCase())
            )
        );
    }, [search, rows, searchFields]);
    const handleChangePage = (event: unknown, newPage: number) => setPage(newPage);
    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };
    return (
        <>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Pagetitle></Pagetitle>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField sx={{ float: "right", mb: 2 }}
                        label="Search"
                        variant="outlined"
                        size="small"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </Grid>
            </Grid>
            <StyledTableWrapper>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                {columns.map((col) => (
                                    <StyledTableCell key={col.id}>{col.label}</StyledTableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredRows
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((row, index) => (
                                    <StyledTableRow key={index}>
                                        {columns.map((col) => (
                                            <StyledTableCell key={col.id}>    {col.render ? col.render(row) : row[col.id]}</StyledTableCell>
                                        ))}
                                    </StyledTableRow>
                                ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    component="div"
                    count={filteredRows.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </StyledTableWrapper>
        </>
    );
}
