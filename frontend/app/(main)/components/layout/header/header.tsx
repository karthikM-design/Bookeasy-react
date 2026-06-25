"use client";

import React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Button,
  Stack,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  useTheme,
  useMediaQuery,
  Switch,
} from "@mui/material";
import {
  Menu as MenuIcon,
  KeyboardArrowDownOutlined,
  Notifications,
  Settings,
  AccessibleForward,
  ManageAccounts,
  DarkMode,
  Logout,
  LightMode,
  MoreVertTwoTone
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import SearchBar from "../search/SearchBar";
import AppLogo from "./applogo";
import LogoutButton from "../../LogoutButton/LogoutButton";
interface HeaderProps {
  handleDrawerToggle: () => void;
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}
interface LogoutButtonProps {
  onLogout: () => void;
}

// Simple badge-style switch for dark mode
const MaterialUISwitch = styled(Switch)(({ theme }) => ({
  width: 48,
  height: 28,
  padding: 6,
  "& .MuiSwitch-switchBase": {
    margin: 2,
    padding: 0,
    transform: "translateX(2px)",
    "&.Mui-checked": {
      transform: "translateX(22px)",
    },
  },
  "& .MuiSwitch-thumb": {
    width: 22,
    height: 22,
  },
}));

export default function Header({ handleDrawerToggle, darkMode, setDarkMode }: HeaderProps) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  //Profile menu state
  const [profileAnchorEl, setProfileAnchorEl] = React.useState<null | HTMLElement>(null);
  const isProfileOpen = Boolean(profileAnchorEl);
  const handleProfileClick = (e: React.MouseEvent<HTMLButtonElement>) => setProfileAnchorEl(e.currentTarget);
  const handleProfileClose = () => setProfileAnchorEl(null);
  //mobilemenu
  const [open, setOpen] = React.useState(false);
  const mobilemenuClickOpen = () => {
    setOpen(true);
  };
  const mobilemenuClickClose = () => {
    setOpen(false);
  };
  // const [mobileAnchorEl, setmobileAnchorEl] = React.useState<null | HTMLElement>(null);
  // const ismobileOpen = Boolean(mobileAnchorEl);
  // const handlemobileClick = (e: React.MouseEvent<HTMLButtonElement>) => setmobileAnchorEl(e.currentTarget);
  // const handlemobileClose = () => setmobileAnchorEl(null);
  // Dummy desktop nav items
  const navItems = [
    { label: "Home Page", onClick: () => { } },
    { label: "Documents", onClick: () => { } },
    { label: "Support", onClick: () => { } },
    { label: "Contact Us", onClick: () => { } },
  ];
  const handleLogout = () => {
    sessionStorage.removeItem("token"); // or sessionStorage if you switch to session
    window.location.href = "/login"; // redirect to login page
  };
  return (
    <AppBar position="fixed">
      <Toolbar sx={{ gap: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {(!isDesktop) && (
            <IconButton color="inherit" edge="start" onClick={handleDrawerToggle} aria-label="open drawer">
              <MenuIcon />
            </IconButton>
          )}
          {/* Logo */}
          <Box sx={(theme) => ({
            [theme.breakpoints.down("md")]: {
              display: "none",
            },
          })}>
            <AppLogo></AppLogo>
          </Box>
          {/*Desktop nav*/}
          {isMobile && (
            <>
              <IconButton onClick={mobilemenuClickOpen}>
                <MoreVertTwoTone>
                </MoreVertTwoTone>
              </IconButton>
              <Menu open={open} onClose={mobilemenuClickClose} PaperProps={{ sx: { minWidth: 220 } }}>
                <Stack direction="column" spacing={1}>
                  {navItems.map((item) => (
                    <Button key={item.label} color="inherit" endIcon={<KeyboardArrowDownOutlined />} onClick={item.onClick}>
                      {item.label}
                    </Button>
                  ))}
                </Stack>
              </Menu>
            </>
          )}
          {isDesktop && (
            <Stack direction="row" spacing={1}>
              {navItems.map((item) => (
                <Button key={item.label} color="inherit" endIcon={<KeyboardArrowDownOutlined />} onClick={item.onClick}>
                  {item.label}
                </Button>
              ))}
            </Stack>
          )}
        </Box>
        {/* Mobile hamburger */}
        {/* Spacer */}
        {/* <Box sx={{ flexGrow: 1 }} /> */}
        <Box sx={(theme) => ({
          [theme.breakpoints.down("md")]: {
            gap: 1
          },
          ml: 'auto', display: "flex", alignItems: "center", gap: 2
        })}>
          {/* Dark mode toggle */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <LightMode />
            <MaterialUISwitch checked={darkMode} onChange={(e, checked) => setDarkMode(checked)} />
            <DarkMode />
          </Box>

          {/* Notifications */}
          <IconButton color="inherit" aria-label="notifications" >
            <Notifications />
          </IconButton>

          {/* Avatar / Profile */}
          <IconButton onClick={handleProfileClick} >
            <Avatar alt="User" src="/assets/images/user-image.jpg" sx={{ width: 32, height: 32 }} />
          </IconButton>

          {/* Profile menu */}
          <Menu anchorEl={profileAnchorEl} open={isProfileOpen} onClose={handleProfileClose} PaperProps={{ sx: { minWidth: 220 } }}>
            <Box sx={{ p: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
              <Avatar src="/assets/images/user-image.jpg" sx={{ width: 40, height: 40 }} />
              <Box>
                <Typography variant="subtitle1">Zen Ripper</Typography>
                <Typography variant="body2" color="text.secondary">
                  UI Developer
                </Typography>
              </Box>
            </Box>
            <Divider />
            <MenuItem>
              <Settings fontSize="small" sx={{ mr: 1 }} />
              Preferences
            </MenuItem>
            <MenuItem>
              <AccessibleForward fontSize="small" sx={{ mr: 1 }} />
              Accessibility
            </MenuItem>
            <MenuItem>
              <ManageAccounts fontSize="small" sx={{ mr: 1 }} />
              App Settings
            </MenuItem>
            <Divider />
            <MenuItem>
              <DarkMode fontSize="small" sx={{ mr: 1 }} />
              Dark Mode
              <Box sx={{ flexGrow: 1 }} />
              <MaterialUISwitch checked={darkMode} onChange={(e, checked) => setDarkMode(checked)} />
            </MenuItem>
            <Divider />
            <LogoutButton onLogout={handleLogout} />
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
