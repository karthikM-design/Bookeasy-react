"use client";
import React, { useState, useEffect } from "react";
//import RoleDropdown from "@/app/components/CompanyMaster/CompanyDropdown";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Backdrop,
  CircularProgress,
  DialogProps
} from "@mui/material";
import { Company } from "../../types/company";
import axios from "axios"; // 👈 Add axios import
import { logToBackend } from "@/app/(main)/utils/logToBackend";

interface CompanyModalProps extends DialogProps{
  open: boolean;
  onClose: () => void;
  onSave: (company: { CompanyName: string; CompanyCode: string; FilePath?: string; }) => void;
  initialData?: Company | null;
  
}

const CompanyModal: React.FC<CompanyModalProps> = ({
  open,
  onClose,
  onSave,
  initialData,
  ...dialogProps
}) => {
  const [companyName, setCompanyName] = useState("");
  const [companyCode, setCompanyCode] = useState("");
  const [file, setFile] = useState<File | null>(null); // 👈 File state
  const [uploadedFilePath, setUploadedFilePath] = useState<string | null>(null); // 👈 Uploaded file path
  const [errors, setErrors] = useState<{ companyName?: string; companyCode?: string }>({});
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<number | null>(null);

  useEffect(() => {
    if (initialData) {
      setCompanyName(initialData.CompanyName);
      setCompanyCode(initialData.CompanyCode);
    } else {
      setCompanyName("");
      setCompanyCode("");
    }
    setFile(null);
    setUploadedFilePath(null);
    setErrors({});
  }, [initialData, open]);

  const validate = () => {
    const newErrors: typeof errors = {};
  
    if (!companyName.trim()) newErrors.companyName = "Company Name is required";
    else if (companyName.length > 50) newErrors.companyName = "Max 50 characters allowed";
  
    if (!companyCode.trim()) newErrors.companyCode = "Company Code is required";
    
    //else if (roleCode.length > 5) newErrors.roleCode = "Max 5 digits allowed";
  
    setErrors(newErrors);
  
    return Object.keys(newErrors).length === 0;
  };
  
   // 👇 Handle file upload (to backend)
  const handleFileUpload = async () => {
    if (!file) return null;
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data.success) {
        setUploadedFilePath(res.data.file.path);
        return res.data.file.path;
      }
    } catch (err) {
      console.error("File upload failed", err);
      logToBackend("error", "File upload failed", String(err));
    }
    return null;
  };

  const handleSave = async ()  => {
    if (!validate()) return; 

    setLoading(true);
    try {
      let uploadedPath = uploadedFilePath;
      if (file && !uploadedFilePath) {
        uploadedPath = await handleFileUpload();
      }
        await  onSave({ CompanyName: companyName.trim(), CompanyCode: companyCode.trim() });
      } catch (error) {
           if (error instanceof Error) {
                    // send to backend log
                    logToBackend("error", error.message, error.stack);
                  } else {
                    logToBackend("error", "Unknown error in fetchCompany", String(error));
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
  open={loading}
>
  <CircularProgress color="inherit" />
</Backdrop>
    <Dialog open={open} onClose={onClose} {...dialogProps}>
      <DialogTitle>{initialData ? "Edit Company" : "Add Company"}</DialogTitle>
      <DialogContent>
        <TextField
          label="Company Name"
          value={companyName}
          onChange={(e) => {
            setCompanyName(e.target.value);
            if (errors.companyName) {
              setErrors((prev) => ({ ...prev, companyName: "" })); // clear error while typing
            }
          }}
          fullWidth
          margin="dense"
          error={!!errors.companyName}
          helperText={errors.companyName}
        />
        <TextField
          label="Company Code"
          value={companyCode}
          onChange={(e) => {
            setCompanyCode(e.target.value);
            if (errors.companyCode) {
              setErrors((prev) => ({ ...prev, companyCode: "" })); // clear error while typing
            }
          }}
          fullWidth
          margin="dense"
          error={!!errors.companyCode}
          helperText={errors.companyCode}
        />
         
          {/* 👇 File Picker Section
          <div style={{ marginTop: 16 }}>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Upload file
            </label>
            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            {file && (
              <p style={{ fontSize: "0.9rem", marginTop: "6px" }}>
                Selected: <strong>{file.name}</strong>
              </p>
            )}
            {uploadedFilePath && (
              <p style={{ color: "green", fontSize: "0.85rem" }}>Uploaded successfully</p>
            )}
          </div> */}
        {/* <RoleDropdown value={selectedRole} onChange={setSelectedRole} /> */}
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

export default CompanyModal;
