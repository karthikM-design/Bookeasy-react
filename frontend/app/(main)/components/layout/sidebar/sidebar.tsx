"use client";
import React from "react";
import Link from "next/link";
import {
  Box,
  IconButton,
  Popover,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse,
  Tooltip,
  Drawer, 
  Divider,
  useTheme,
  useMediaQuery,
  Icon,
  SvgIcon,
} from "@mui/material";
import {
  DashboardCustomize,
  PersonPin,
  KeyboardDoubleArrowRightTwoTone,
  Info as InfoIcon,
  ExpandLess,
  ExpandMore,
  ChevronRight,
} from "@mui/icons-material";
import { usePathname } from "next/navigation";
import AppLogo from "../header/applogo";
import { hover } from "framer-motion";
interface SidebarProps {
  open: boolean;
  handleDrawerToggle: () => void;
}
interface MenuItem {
  icon: React.ReactNode;
  label: string;
  path?: string;
  children?: MenuItem[];
}
const menuItems: MenuItem[] = [
  // { icon: <DashboardCustomize />, label: "Dashboard", path: "/pages/Dashboard" },
  {
    icon: <PersonPin />,
    label: "Master",
    children: [
       { icon: <KeyboardDoubleArrowRightTwoTone />, label: "Company Master", path: "/company" },
      { icon: <KeyboardDoubleArrowRightTwoTone />, label: "Role Master", path: "/roles" },
      { icon: <KeyboardDoubleArrowRightTwoTone />, label: "Plant Master", path: "/plants" },
    ],
  },
  // { icon: <InfoIcon />, label: "About", path: "/pages/About" },
];
export default function Sidebar({ open, handleDrawerToggle }: SidebarProps) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
  const [activeMenu, setActiveMenu] = React.useState<MenuItem | null>(null);
  const [mobileExpanded, setMobileExpanded] = React.useState<{ [key: string]: boolean }>({});
  const handleDesktopClick = (event: React.MouseEvent<HTMLElement>, item: MenuItem) => {
    if (item.children) {
      if (activeMenu?.label === item.label) {
        setActiveMenu(null);
        setAnchorEl(null);
      } else {
        setActiveMenu(item);
        setAnchorEl(event.currentTarget);
      }
    }
  };
  const handleMobileExpand = (label: string) => {
    setMobileExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
  };
  // Helper to check if menu or any child is active
  const isMenuActive = (item: MenuItem) => {
    if (item.path && pathname === item.path) return true;
    if (item.children) return item.children.some((child) => child.path === pathname);
    return false;
  };
  // ----------------------- Desktop Sidebar -----------------------
  const DesktopSidebar = (
    <Box className="sidebar_desktop"
      sx={{
        position: "fixed",
        top: "80px",
        left: 0,
        width: 80,
        height: "100%",
        bgcolor: "background.paper",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pt: 2,
        boxShadow: 3,
        borderRight: theme.palette.mode === "light" ? "1px solid #C3D3DB" : "1px solid #262D30",
      }}
    >
      {menuItems.map((item) => (
        <Tooltip key={item.label} title={item.label} placement="right" arrow>
          <Box sx={{ position: "relative", mb: 2 }}>
            {item.children ? (
              <IconButton
                onClick={(e) => handleDesktopClick(e, item)}
                sx={{
                  borderRadius: isMenuActive(item) ? "8px" : "8px",
                  bgcolor: isMenuActive(item) ? "primary.main" : "inherit",
                  color: isMenuActive(item) ? "#fff" : "inherit",
                  "&:hover": {
                    bgcolor: isMenuActive(item) ? "primary.main" : "inherit",
                    color: isMenuActive(item) ? "#fff" : "inherit",
                  }
                }}
              >
                {React.cloneElement(item.icon as React.ReactElement, {
                  sx: { color: isMenuActive(item) ? "#fff" : theme.palette.sidebar.iconDefault },
                })}
                <ChevronRight
                  fontSize="small"
                  sx={{
                    position: "absolute",
                    right: -15,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: theme.palette.sidebar.iconDefault
                  }}
                />
              </IconButton>
            ) : (                                                              
              <IconButton
                component={Link}
                href={item.path!}
                sx={{
                  borderRadius: isMenuActive(item) ? "8px" : "8px",
                  bgcolor: isMenuActive(item) ? "primary.main" : "inherit",
                  color: isMenuActive(item) ? "#fff" : "inherit",
                  "&:hover": {
                    bgcolor: isMenuActive(item) ? "primary.main" : "inherit",
                    color: isMenuActive(item) ? "#ffffff" : "inherit",
                  }
                }}>
                {React.cloneElement(item.icon as React.ReactElement, {
                  sx: { color: isMenuActive(item) ? "#ffffff" : theme.palette.sidebar.iconDefault },
                })}       </IconButton>
            )}
            {/* {item.children && (
              <ChevronRight
                fontSize="small"
                sx={{
                  position: "absolute",
                  right: -15,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: theme.palette.sidebar.iconDefault
                }}
              />
            )} */}
          </Box>
        </Tooltip>
      ))}

      {activeMenu?.children && (
        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={() => setActiveMenu(null)}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "left" }}
          disableRestoreFocus
        >
          <List>
            {activeMenu.children.map((child) => (
              <ListItem
                key={child.label}
                component={Link}
                href={child.path!}
                sx={{
                  bgcolor: pathname === child.path ? "primary.main" : "inherit",
                  color: pathname === child.path ? "#fff" : "inherit",
                }}
              >
                {React.cloneElement(child.icon as React.ReactElement, {
                  sx: { color: pathname === child.path ? "#fff" : theme.palette.sidebar.iconDefault },
                })}

                <ListItemText primary={child.label} />
              </ListItem>
            ))}
          </List>
        </Popover>
      )}
    </Box>
  );
  // ----------------------- Mobile Drawer -----------------------
  const MobileDrawer = (
    <Drawer anchor="left" open={open} onClose={handleDrawerToggle}>
      <Box sx={{ p: 2, display: "block", mx: "auto" }}>
        <AppLogo />
      </Box>
      <Divider />
      <Box sx={{ width: 250 }} role="presentation">
        <List>
          {menuItems.map((item) => (
            <React.Fragment key={item.label}>
              {item.children ? (
                <>
                  <ListItem
                    button="true"
                    onClick={() => handleMobileExpand(item.label)}
                    sx={{
                      bgcolor: isMenuActive(item) ? "primary.main" : "inherit",
                      color: isMenuActive(item) ? "#fff" : "inherit",
                    }}
                  >
                    <ListItemIcon sx={{ color: isMenuActive(item) ? "#fff" : "inherit" }}>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.label} />
                    {mobileExpanded[item.label] ? <ExpandLess /> : <ExpandMore />}
                  </ListItem>
                  <Collapse in={mobileExpanded[item.label]} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {item.children.map((child) => (
                        <ListItem
                          key={child.label}
                          component={Link}
                          href={child.path!}
                          button
                          onClick={handleDrawerToggle}
                          sx={{
                            pl: 4,
                            bgcolor: pathname === child.path ? "primary.main" : "inherit",
                            color: pathname === child.path ? "#fff" : "inherit",
                          }}
                        >
                          <ListItemIcon sx={{ color: pathname === child.path ? "#fff" : "inherit" }}>{child.icon}</ListItemIcon>
                          <ListItemText primary={child.label} />
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                </>
              ) : (
                <ListItem
                  component={Link}
                  href={item.path!}
                  button
                  onClick={handleDrawerToggle}
                  sx={{
                    bgcolor: isMenuActive(item) ? "primary.main" : "inherit",
                    color: isMenuActive(item) ? "#fff" : "inherit",
                  }}
                >
                  <ListItemIcon sx={{ color: isMenuActive(item) ? "#fff" : "inherit" }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItem>
              )}
            </React.Fragment>
          ))}
        </List>
      </Box>
    </Drawer>
  );

  return <>{isDesktop ? DesktopSidebar : MobileDrawer}</>;
}
