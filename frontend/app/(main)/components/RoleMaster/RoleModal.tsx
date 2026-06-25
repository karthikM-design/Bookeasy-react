"use client";
import React, { useState, useEffect } from "react";
import RoleDropdown from "@/app/(main)/components/RoleMaster/RoleDropdown";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Backdrop,
  CircularProgress,
  DialogProps,
} from "@mui/material";
import { Role } from "../../types/role";
import { logToBackend } from "@/app/(main)/utils/logToBackend";
interface RoleModalProps extends DialogProps{
  open: boolean;
  onClose: () => void;
  onSave: (role: { RoleName: string; RoleCode: string }) => void;
  initialData?: Role | null;
}
const RoleModal: React.FC<RoleModalProps> = ({
  open,
  onClose,
  onSave,
  initialData,
  ...dialogProps
}) => {
  const [roleName, setRoleName] = useState("");
  const [roleCode, setRoleCode] = useState("");
  const [errors, setErrors] = useState<{ roleName?: string; roleCode?: string }>({});
  const [loading, setLoading] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [selectedRole, setSelectedRole] = useState<number | null>(null);
  useEffect(() => {
    if (initialData) {
      setRoleName(initialData.RoleName);
      setRoleCode(initialData.RoleCode);
    } else {
      setRoleName("");
      setRoleCode("");
    }
    setErrors({});
  }, [initialData, open]);
  const validate = () => {
    const newErrors: typeof errors = {}; 
    if (!roleName.trim()) newErrors.roleName = "Role Name is required";
    else if (roleName.length > 50) newErrors.roleName = "Max 50 characters allowed";
    if (!roleCode.trim()) newErrors.roleCode = "Role Code is required"; 
    //else if (roleCode.length > 5) newErrors.roleCode = "Max 5 digits allowed";
    setErrors(newErrors); 
    return Object.keys(newErrors).length === 0;
  };
  const handleSave = async ()  => {
    if (!validate()) return; 
    setLoading(true);
    try {
        await  onSave({ RoleName: roleName.trim(), RoleCode: roleCode.trim() });
      } catch (error) {
           if (error instanceof Error) {
                    // send to backend log
                    logToBackend("error", error.message, error.stack);
                  } else {
                    logToBackend("error", "Unknown error in fetchRoles", String(error));
                  }
        // keep modal open, show error via snackbar in parent
      } finally {
        setLoading(false);
      }
    //onSave({ RoleName: roleName, RoleCode: roleCode });
  };
  return (
    <>
    <Backdrop
  sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
  open={loading}>
  <CircularProgress color="inherit" />
</Backdrop>
    <Dialog open={open} onClose={onClose} {...dialogProps}>
      <DialogTitle>{initialData ? "Edit Role" : "Add Role"}</DialogTitle>
      <DialogContent>
        <TextField
          label="Role Name"
          value={roleName}
          onChange={(e) => {
            setRoleName(e.target.value);
            if (errors.roleName) {
              setErrors((prev) => ({ ...prev, roleName: "" })); // clear error while typing
            }
          }}
          fullWidth
          margin="dense"
          error={!!errors.roleName}
          helperText={errors.roleName}
        />
        <TextField
          label="Role Code"
          value={roleCode}
          onChange={(e) => {
            setRoleCode(e.target.value);
            if (errors.roleCode) {
              setErrors((prev) => ({ ...prev, roleCode: "" })); // clear error while typing
            }
          }}
          fullWidth
          margin="dense"
          error={!!errors.roleCode}
          helperText={errors.roleCode}
        />
        
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave}  variant="contained" color="primary">
          {initialData ? "Update" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
    </>
  );
};
export default RoleModal;
