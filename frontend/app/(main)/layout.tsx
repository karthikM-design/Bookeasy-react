"use client";
import React, { ReactNode, useState } from "react";
import Sidebar from "./components/layout/sidebar/sidebar";
import Header from "./components/layout/header/header";
import LoaderWrapper from "./components/layout/loaderwrapper/loaderwrapper";
import { lightTheme, darkTheme } from "@/app/(main)/utils/theme/DefaultColors";
import { Box, CssBaseline, ThemeProvider, useMediaQuery, useTheme } from "@mui/material";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  // wait until pathname is known to avoid hydration mismatch
  if (!pathname) return <div style={{ display: "none" }} />;

  const isAuthPage = pathname === "/login";

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  return (
    <html lang="en">
      <head>
        <title>Book Easy</title>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
          <CssBaseline />

          {/* {isAuthPage ? (
            // Directly render login page without layout
            children
          ) : ( */}
            // Full app layout for all other routes
            <Box sx={{ display: "flex" }}>
              <Header
                handleDrawerToggle={handleDrawerToggle}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
              <Sidebar open={mobileOpen} handleDrawerToggle={handleDrawerToggle} />
              <Box
                component="main"
                sx={{
                  flexGrow: 1,
                  p: 3,
                  mt: "80px",
                  ml: isDesktop ? "80px" : 0,
                }}
              >
                <LoaderWrapper>{children}</LoaderWrapper>
              </Box>
            </Box>
          {/* )} */}
        </ThemeProvider>
      </body>
    </html>
  );
}
