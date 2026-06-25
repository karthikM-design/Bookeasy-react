"use client";
import React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
interface AppLogoProps {
    width?: number;
    height?: number;
}
export default function AppLogo({ width = 80, height = 40 }: AppLogoProps) {
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";
    const isMobile = useMediaQuery(theme.breakpoints.down("md"))
    const logoSrc = isDarkMode ? "/assets/images/logo-dark.svg": "/assets/images/logo-light.svg";
    return (
        <Box
            component="img"
            src={logoSrc}
            alt="App Logo"
            sx={{
                width,
                height,
                objectFit: "contain",
                cursor: "pointer",
            }}
        />
    );
}
