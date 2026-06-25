"use client";
import React, { ReactNode, useState } from "react";
import { lightTheme, darkTheme } from "@/app/(main)/utils/theme/DefaultColors";
import { Box, CssBaseline, ThemeProvider, useMediaQuery, useTheme } from "@mui/material";
export default function LoginLayout({ children }: { children: React.ReactNode }) {
      const [darkMode, setDarkMode] = useState(false);
    return <html><body><ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
    <CssBaseline />
{children}</ThemeProvider></body></html>;
  }