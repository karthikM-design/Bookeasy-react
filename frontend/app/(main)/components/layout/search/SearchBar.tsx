"use client";
import React from "react";
import { alpha, styled } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import { SearchTwoTone } from "@mui/icons-material";
import { useMediaQuery, useTheme, Dialog, DialogActions, DialogContent,IconButton } from "@mui/material";
const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: "8px",
  backgroundColor:
    theme.palette.mode === "light"
      ? alpha(theme.palette.common.white, 0.15)
      : alpha(theme.palette.background.default, 0.25), // dark mode background
  "&:hover": {
    color: theme.palette.primary.main,
    backgroundColor:
      theme.palette.mode === "light" ? "#f5f5f5" : alpha(theme.palette.background.paper, 0.35),
  },
  marginLeft: 0,
  width: "100%",
  border: `1px solid ${theme.palette.mode === "light" ? theme.palette.divider : alpha(theme.palette.divider, 0.2)}`,
  [theme.breakpoints.up("sm")]: {
    width: "auto",
    minWidth: 320,
  },
}));
// Icon wrapper
const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor:
    theme.palette.mode === "light"
      ? "#f3f3f3"
      : alpha(theme.palette.background.paper, 0.15), // dark mode icon background
}));
// Input field
const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: theme.palette.text.primary, // automatically switches in dark mode
  width: "100%",
  fontWeight: "500",
  fontSize: "14px",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1.2, 1.2, 1.2, 0),
    paddingLeft: `calc(1em + ${theme.spacing(6)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "24ch",
    },
  },
}));
export default function SearchBar() {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const theme = useTheme();
  const ismobileview = useMediaQuery(theme.breakpoints.down("md"));
  const isDesktopview = useMediaQuery(theme.breakpoints.up("md"));
  return (
    <>
      {ismobileview && (
        <React.Fragment>
          <IconButton color="inherit" onClick={handleClickOpen} aria-label="notifications" sx={{ ml: 1 }}>
            <SearchTwoTone />
          </IconButton>
          <Dialog open={open} onClose={handleClose}>
           
            <DialogContent>
           
            <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search…"
              inputProps={{ "aria-label": "search" }}
            />
          </Search>
            </DialogContent>
           
          </Dialog>
        </React.Fragment>
      )}
      {isDesktopview && (
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search…"
              inputProps={{ "aria-label": "search" }}
            />
          </Search>
        </Box>
      )}
    </>
  );
}
