"use client";
import React, { useState, useEffect } from "react";
import CompanyDropdown from "@/app/(main)/components/PlantMaster/CompanyDropdown";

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
import { Plant } from "../../types/plant";
import { logToBackend } from "@/app/(main)/utils/logToBackend";

interface PlantModalProps extends DialogProps{
  open: boolean;
  onClose: () => void;
  onSave: (plant: { PlantName: string; PlantCode: string; CompanyCode:string |null}) => void;
  initialData?: Plant | null;
  
}

const PlantModal: React.FC<PlantModalProps> = ({
  open,
  onClose,
  onSave,
  initialData,
  ...dialogProps
}) => {
  const [plantName, setPlantName] = useState("");
  const [plantCode, setPlantCode] = useState("");
  
  
  const [selectedCompanyCode, setSelectedCompanyCode] = useState<string | null>(null);
  
  
  const [errors, setErrors] = useState<{ plantName?: string; plantCode?: string;CompanyCode?:string ;}>({});
  const [loading, setLoading] = useState(false);



  useEffect(() => {
    if (initialData) {
       setPlantCode(initialData.PlantCode);
       setPlantName(initialData.PlantName);
       setSelectedCompanyCode(initialData.CompanyCode);
     
    } else {
      setPlantCode("");
      setPlantName("");
      setSelectedCompanyCode(null);
   
    }
    setErrors({});
  }, [initialData, open]);

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!plantCode.trim()) newErrors.plantCode = "Plant Code is required";
    
    if (!plantCode.trim()) newErrors.plantCode = "Plant Code is required";

    if (!plantName.trim()) newErrors.plantName = "Plant Name is required";
    else if (plantName.length > 50) newErrors.plantName = "Max 50 characters allowed";
  
    //else if (plantCode.length > 5) newErrors.plantCode = "Max 5 digits allowed";
  
    setErrors(newErrors);
  
    return Object.keys(newErrors).length === 0;
  };
  

  const handleSave = async ()  => {
    if (!validate()) return; 

    setLoading(true);
    try {
        await  onSave({ PlantName: plantName.trim(), PlantCode: plantCode.trim(),CompanyCode:selectedCompanyCode });
      } catch (error) {
           if (error instanceof Error) {
                    // send to backend log
                    logToBackend("error", error.message, error.stack);
                  } else {
                    logToBackend("error", "Unknown error in fetchPlants", String(error));
                  }
        // keep modal open, show error via snackbar in parent
      } finally {
        setLoading(false);
      }
   
    //onSave({ plantName: plantName, PlantCode: plantCode });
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
      <DialogTitle>{initialData ? "Edit Plant" : "Add Plant"}</DialogTitle>
      <DialogContent>
      <CompanyDropdown value={selectedCompanyCode} onChange={setSelectedCompanyCode} />
        <TextField
          label="Plant Code"
          value={plantCode}
          onChange={(e) => {
            setPlantCode(e.target.value);
            if (errors.plantCode) {
              setErrors((prev) => ({ ...prev, plantCode: "" })); // clear error while typing
            }
          }}
          fullWidth
          margin="dense"
          error={!!errors.plantCode}
          helperText={errors.plantCode}
        />
        <TextField
          label="Plant Name"
          value={plantName}
          onChange={(e) => {
            setPlantName(e.target.value);
            if (errors.plantName) {
              setErrors((prev) => ({ ...prev, plantName: "" })); // clear error while typing
            }
          }}
          fullWidth
          margin="dense"
          error={!!errors.plantName}
          helperText={errors.plantName}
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

export default PlantModal;
