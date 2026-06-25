import React,  { useState, useEffect }  from "react";
import { Box, Button, Card, CardHeader, CardContent, Typography,Snackbar, Alert,Dialog,DialogTitle,DialogContent,DialogActions,Backdrop,CircularProgress } from "@mui/material";
import CompanyList from "./CompanyList";
import CompanyModal from "./CompanyModal";
import { Company } from "../../types/company";
import { fetchWithToken } from "@/app/(main)/utils/fetchWithToken";
import LogoutButton from "@/app/(main)/components/LogoutButton/LogoutButton";
import { logToBackend } from "@/app/(main)/utils/logToBackend";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const CompanyMaster: React.FC = () => {
    const [company, setcompany] = useState<Company[]>([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingCompany, setEditingCompany] = useState<Company | null>(null);

    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">("success");

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [companyToDelete, setCompanyToDelete] = useState<Company | null>(null);
    const [loading, setLoading] = useState(false);

    const [totalcompany, setTotalCompany] = useState(0);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);
    const [search, setSearch] = useState("");
    const [sortField, setSortField] = useState<keyof Company>("CompanyName");
    const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
    const [totalCount, setTotalCount] = useState(0);



    const showSnackbar = (message: string, severity: "success" | "error") => {
        setSnackbarMessage(message);
        setSnackbarSeverity(severity);
        setSnackbarOpen(true);
      };
  

    const fetchCompany = async () => {
        try {
          setLoading(true);   // start loader
          // const res = await fetch(`${API_URL}/api/roles`);
 
 
          const data = await fetchWithToken(
            `${API_URL}/api/company?search=${search}&page=${page}&limit=${limit}&sortField=${sortField}&sortDirection=${sortDirection}`
          );
          //const data = await res.json();
          // setRoles(data);
          setcompany(data.company);
          
          setTotalCount(data.total);
        } catch (err) {
          console.log("test");
          console.error("Error fetching Company:", err);
          if (err instanceof Error) {
            // send to backend log
            logToBackend("error", err.message, err.stack);
          } else {
            logToBackend("error", "Unknown error in fetchCompany", String(err));
          }
        } finally {
                setLoading(false);
            // stop loader
        }
      };
    useEffect(() => {
        fetchCompany();
      }, [page, limit, search, sortField, sortDirection]);
    
      const handleAdd = () => {
        setEditingCompany(null);
        setModalOpen(true);
      };
    
      const handleEdit = (company: Company) => {
        setEditingCompany(company);
        setModalOpen(true);
      };
    
      const handleDelete = (company: Company) => {
        setCompanyToDelete(company);
        setConfirmOpen(true);
      };
      const confirmDelete = async () => {
        if (!companyToDelete) return;
        setLoading(true);
        try {
           await fetchWithToken(`${API_URL}/api/company/${companyToDelete.Id}`, {
            method: "DELETE",
          });
      
          setcompany(company.filter((r) => r.Id !== companyToDelete.Id));
          showSnackbar("Company deleted successfully!", "success");
        } catch (error: unknown) {
    
          if (error instanceof Error) {
            console.error(error);
            showSnackbar(error.message || "Something went wrong!", "error");
            // send to backend log
            logToBackend("error", error.message, error.stack);
          } else {
            logToBackend("error", "Unknown error in fetchCompany", String(error));
          }
        } finally {
            setLoading(false);
          setConfirmOpen(false);
          setCompanyToDelete(null);
        }
      };
      
      const handleLogout = () => {
        sessionStorage.removeItem("token"); // or sessionStorage if you switch to session
      window.location.href = "/login"; // redirect to login page
      };
      const handleSave = async (data: { CompanyName: string; CompanyCode: string }) => {
        if (editingCompany) {
        try {

       
          const updated  = await fetchWithToken(`${API_URL}/api/company/${editingCompany.Id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          setcompany(company.map((r) => (r.Id === updated.Id ? updated : r)));
          showSnackbar("Company updated successfully!", "success");
          setModalOpen(false);
        }
       catch (error: unknown) {
        
        if (error instanceof Error) {
          console.error(error);
        showSnackbar(error.message || "Failed to update Company", "error");
          // send to backend log
          logToBackend("error", error.message, error.stack);
        } else {
          logToBackend("error", "Unknown error in fetchCompany", String(error));
        }
      } finally {
        setLoading(false);
      }
                  
        } 
        else {
          try {
          const newCompany = await fetchWithToken(`${API_URL}/api/company`, {
            method: "POST", 
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
        
    
      
      
        showSnackbar("Company created successfully!", "success");
        fetchCompany();
        setcompany([...company, newCompany]);
        setModalOpen(false);
      
         
        } catch (error: unknown) {
          
          if (error instanceof Error) {
            console.error(error);
          showSnackbar(error.message || "Failed to create Company", "error");
            // send to backend log
            logToBackend("error", error.message, error.stack);
          } else {
            logToBackend("error", "Unknown error in fetchCompany", String(error));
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
        title={<Typography variant="h6">Company Master</Typography>}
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
        {/* <RoleList roles={roles} onEdit={handleEdit} onDelete={handleDelete} /> */}
        <CompanyList
          companys={company}
          onEdit={handleEdit}
          onDelete={handleDelete}
          page={page}
          limit={limit}
          total={totalcompany}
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

      <CompanyModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initialData={editingCompany}
        fullWidth
        maxWidth="sm" 
      />
        <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
    <DialogTitle>Confirm Delete</DialogTitle>
    <DialogContent>
      Are you sure you want to delete Company `{companyToDelete?.CompanyName}`?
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

export default CompanyMaster;
