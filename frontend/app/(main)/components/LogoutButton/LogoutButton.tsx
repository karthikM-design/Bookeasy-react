"use client";
import React from "react";
import { MenuItem } from "@mui/material";
import { Logout } from "@mui/icons-material";
interface LogoutButtonProps {
  onLogout: () => void;
}

const LogoutButton: React.FC<LogoutButtonProps> = ({ onLogout }) => {
  return (
     <MenuItem onClick={onLogout}>
              <Logout fontSize="small" sx={{ mr: 1 }} />
              Logout
     </MenuItem>
  );
};

export default LogoutButton;
export type {LogoutButtonProps}; //optional but helps TypeScript
