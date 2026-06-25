import React,  { useState, useEffect }  from "react";
import { Box, Button, Card, CardHeader, CardContent, Typography,Snackbar, Alert,Dialog,DialogTitle,DialogContent,DialogActions,Backdrop,CircularProgress } from "@mui/material";
import PlantList from "./PlantList";
import PlantModal from "./PlantModel";
import { Plant } from "../../types/plant";
import { fetchWithToken } from "@/app/(main)/utils/fetchWithToken";
import LogoutButton from "@/app/(main)/components/LogoutButton/LogoutButton";
import { logToBackend } from "@/app/(main)/utils/logToBackend";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const PlantMaster: React.FC = () => {
    const [plants, setPlants] = useState<Plant[]>([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingPlant, setEditingPlant] = useState<Plant | null>(null);

    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">("success");

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [plantToDelete, setPlantToDelete] = useState<Plant | null>(null);
    const [loading, setLoading] = useState(false);

    const [totalPlants, setTotalPlants] = useState(0);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);
    const [search, setSearch] = useState("");
    const [sortField, setSortField] = useState<keyof Plant>("PlantName");
    const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
    const [totalCount, setTotalCount] = useState(0);



    const showSnackbar = (message: string, severity: "success" | "error") => {
        setSnackbarMessage(message);
        setSnackbarSeverity(severity);
        setSnackbarOpen(true);
      };
  

    const fetchPlants = async () => {
        try {
          setLoading(true);   // start loader
          // const res = await fetch(`${API_URL}/api/plants`);
 
 
          const data = await fetchWithToken(
            `${API_URL}/api/plants?search=${search}&page=${page}&limit=${limit}&sortField=${sortField}&sortDirection=${sortDirection}`
          );
          //const data = await res.json();
          // setPlants(data);
          setPlants(data.plants);
          
          setTotalCount(data.total);
        } catch (err) {
          console.log("test");
          console.error("Error fetching plants:", err);
          if (err instanceof Error) {
            // send to backend log
            logToBackend("error", err.message, err.stack);
          } else {
            logToBackend("error", "Unknown error in fetchPlants", String(err));
          }
        } finally {
                setLoading(false);
            // stop loader
        }
      };
    useEffect(() => {
        fetchPlants();
      }, [page, limit, search, sortField, sortDirection]);
    
      const handleAdd = () => {
        setEditingPlant(null);
        setModalOpen(true);
      };
    
      const handleEdit = (plant: Plant) => {
        setEditingPlant(plant);
        setModalOpen(true);
      };
    
      const handleDelete = (plant: Plant) => {
        setPlantToDelete(plant);
        setConfirmOpen(true);
      };
      const confirmDelete = async () => {
        if (!plantToDelete) return;
        setLoading(true);
        try {
           await fetchWithToken(`${API_URL}/api/plants/${plantToDelete.Id}`, {
            method: "DELETE",
          });
      
          setPlants(plants.filter((r) => r.Id !== plantToDelete.Id));
          showSnackbar("Plant deleted successfully!", "success");
        } catch (error: unknown) {
    
          if (error instanceof Error) {
            console.error(error);
            showSnackbar(error.message || "Something went wrong!", "error");
            // send to backend log
            logToBackend("error", error.message, error.stack);
          } else {
            logToBackend("error", "Unknown error in fetchPlants", String(error));
          }
        } finally {
            setLoading(false);
          setConfirmOpen(false);
          setPlantToDelete(null);
        }
      };
      
      const handleLogout = () => {
        sessionStorage.removeItem("token"); // or sessionStorage if you switch to session
      window.location.href = "/login"; // redirect to login page
      };
      const handleSave = async (data: { PlantName: string; PlantCode: string }) => {
        if (editingPlant) {
        try {

       
          const updated  = await fetchWithToken(`${API_URL}/api/plants/${editingPlant.Id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          setPlants(plants.map((r) => (r.Id === updated.Id ? updated : r)));
          showSnackbar("Plant updated successfully!", "success");
          setModalOpen(false);
        }
       catch (error: unknown) {
        
        if (error instanceof Error) {
          console.error(error);
        showSnackbar(error.message || "Failed to update plant", "error");
          // send to backend log
          logToBackend("error", error.message, error.stack);
        } else {
          logToBackend("error", "Unknown error in fetchPlants", String(error));
        }
      } finally {
        setLoading(false);
      }
                  
        } 
        else {
          try {
          const newPlant = await fetchWithToken(`${API_URL}/api/plants`, {
            method: "POST", 
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
        
    
      
      
        showSnackbar("Plant created successfully!", "success");
        fetchPlants();
        setPlants([...plants, newPlant]);
        setModalOpen(false);
      
         
        } catch (error: unknown) {
          
          if (error instanceof Error) {
            console.error(error);
          showSnackbar(error.message || "Failed to create plant", "error");
            // send to backend log
            logToBackend("error", error.message, error.stack);
          } else {
            logToBackend("error", "Unknown error in fetchPlants", String(error));
          }
        } finally {
          setLoading(false);
        }
      }
      };

  return (

    <Card>  
         {/* <LogoutButton onLogout={handleLogout} /> */}

        <Backdrop
  sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
  open={loading}
>
  <CircularProgress />
</Backdrop>

         {/* Snackbar goes here */}
    <Snackbar
      open={snackbarOpen}
      autoHideDuration={3000}
      onClose={() => setSnackbarOpen(false)}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <Alert
        onClose={() => setSnackbarOpen(false)}
        severity={snackbarSeverity}
        sx={{ width: "100%" }}
      >
        {snackbarMessage}
      </Alert>
    </Snackbar>
      <CardHeader
        title={<Typography variant="h6">Plant Master</Typography>}
        action={
          <>
          <Box 
  display="flex" 
  flexDirection={{ xs: 'column', sm: 'row' }} 
  justifyContent="space-between" 
  alignItems={{ xs: 'stretch', sm: 'center' }} 
  mb={1}
  gap={1}
>
          <Button variant="contained" color="primary" onClick={handleAdd}>
            Create
          </Button>
          </Box>
          </>
        }
      />
      <CardContent sx={{ padding: { xs: 1, sm: 2, md: 3 } }}>
        {/* <PlantList plants={plants} onEdit={handleEdit} onDelete={handleDelete} /> */}
        <PlantList
          plants={plants}
          onEdit={handleEdit}
          onDelete={handleDelete}
          page={page}
          limit={limit}
          total={totalPlants}
          setPage={setPage}
          setLimit={setLimit}
          sortField={sortField}
          sortDirection={sortDirection}
          setSortField={setSortField}
          setSortDirection={setSortDirection}
          search={search}
          onSearchChange={setSearch}
          rowsPerPage={limit}
          totalCount={totalCount}
        />
      </CardContent>

      <PlantModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initialData={editingPlant}
        fullWidth
        maxWidth="sm" 
      />
        <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
    <DialogTitle>Confirm Delete</DialogTitle>
    <DialogContent>
      Are you sure you want to delete plant `{plantToDelete?.PlantName}`?
    </DialogContent>
    <DialogActions>
      <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
      <Button color="error" onClick={confirmDelete} >
        Delete
      </Button>
    </DialogActions>
  </Dialog>
    </Card>
  );
};

export default PlantMaster;
