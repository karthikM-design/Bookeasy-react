"use client";
import { Typography } from "@mui/material";
import { usePathname } from "next/navigation";
import {StarTwoTone} from "@mui/icons-material"
export function Pagetitle() {
  const pathname = usePathname();

  // Get the last segment after "/" and format it
  const lastPart = pathname.split("/").filter(Boolean).pop() || "";

  // Convert like "usermaster" → "User Master"
  const formatted =
    lastPart
      .replace(/[-_]/g, " ")       // replace - and _ with space
      .replace(/\b\w/g, (c) => c.toUpperCase()) || "Dashboard"; // capitalize

  return(

    <Typography variant="h4" sx={{display:"flex",alignItems:"center"}}><StarTwoTone></StarTwoTone> {formatted} </Typography>
  ) 
}
