import React, { useState, useEffect } from "react";
import { Box, Button, Card, CardHeader, CardContent, Typography, Snackbar, Alert, Dialog, DialogTitle, DialogContent, DialogActions, Backdrop, CircularProgress } from "@mui/material";
import { Add } from "@mui/icons-material";
import RoleList from "./RoleList";
import RoleModal from "./RoleModal";
import { Role } from "../../types/role";
import { fetchWithToken } from "@/app/(main)/utils/fetchWithToken";
import { logToBackend } from "@/app/(main)/utils/logToBackend";
import { color } from "framer-motion";
const API_URL = process.env.NEXT_PUBLIC_API_URL;
const RoleMaster: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">("success");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState<Role | null>(null);
  const [loading, setLoading] = useState(false);
  const [totalRoles, setTotalRoles] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<keyof Role>("RoleName");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [totalCount, setTotalCount] = useState(0);
  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };
  const fetchRoles = async () => {
    try {
      setLoading(true);   
      // start loader
      // const res = await fetch(`${API_URL}/api/roles`);
      const data = await fetchWithToken(
        `${API_URL}/api/roles?search=${search}&page=${page}&limit=${limit}&sortField=${sortField}&sortDirection=${sortDirection}`
      );
      //const data = await res.json();
      //setRoles(data);
      setRoles(data.roles);
      setTotalCount(data.total);
    } catch (err) {
      console.log("test");
      console.error("Error fetching roles:", err);
      if (err instanceof Error) {
        //send to backend log
        logToBackend("error", err.message, err.stack);
      } 
      else {
        logToBackend("error", "Unknown error in fetchRoles", String(err));
      }
    } finally {
      setLoading(false);
      //stop loader
    }
  };
  useEffect(() => {
    fetchRoles();
  }, [page, limit, search, sortField, sortDirection]);
  const handleAdd = () => {
    setEditingRole(null);
    setModalOpen(true);
  };
  const handleEdit = (role: Role) => {
    setEditingRole(role);
    setModalOpen(true);
  };
  const handleDelete = (role: Role) => {
    setRoleToDelete(role);
    setConfirmOpen(true);
  };
  const confirmDelete = async () => {
    if (!roleToDelete) return;
    setLoading(true);
    try {
      await fetchWithToken(`${API_URL}/api/roles/${roleToDelete.RoleId}`, {
        method: "DELETE",
      });
      setRoles(roles.filter((r) => r.RoleId !== roleToDelete.RoleId));
      showSnackbar("Role deleted successfully!", "success");
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(error);
        showSnackbar(error.message || "Something went wrong!", "error");
        // send to backend log
        logToBackend("error", error.message, error.stack);
      } else {
        logToBackend("error", "Unknown error in fetchRoles", String(error));
      }
    } finally {
      setLoading(false);
      setConfirmOpen(false);
      setRoleToDelete(null);
    }
  };
  const handleLogout = () => {
    sessionStorage.removeItem("token"); // or sessionStorage if you switch to session
    window.location.href = "/login"; // redirect to login page
  };
  const handleSave = async (data: { RoleName: string; RoleCode: string }) => {
    if (editingRole) {
      try {
        const updated = await fetchWithToken(`${API_URL}/api/roles/${editingRole.RoleId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        setRoles(roles.map((r) => (r.RoleId === updated.RoleId ? updated : r)));
        showSnackbar("Role updated successfully!", "success");
        setModalOpen(false);
      }
      catch (error: unknown) {
        if (error instanceof Error) {
          console.error(error);
          showSnackbar(error.message || "Failed to update role", "error");
          // send to backend log
          logToBackend("error", error.message, error.stack);
        } else {
          logToBackend("error", "Unknown error in fetchRoles", String(error));
        }
      } finally {
        setLoading(false);
      }
    }
    else {
      try {
        const newRole = await fetchWithToken(`${API_URL}/api/roles`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        showSnackbar("Role created successfully!", "success");
        fetchRoles();
        setRoles([...roles, newRole]);
        setModalOpen(false);
      } catch (error: unknown) {
        if (error instanceof Error) {
          console.error(error);
          showSnackbar(error.message || "Failed to create role", "error");
          // send to backend log
          logToBackend("error", error.message, error.stack);
        } else {
          logToBackend("error", "Unknown error in fetchRoles", String(error));
        }
      } finally {
        setLoading(false);
      }
    }
  };
  return (
    <Card>
      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loading}
      >
        <CircularProgress />
      </Backdrop>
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
        title={<Typography variant="h6">Role Master</Typography>}
      
        action={      
              <Button size="small" variant="contained" color="primary"  onClick={handleAdd}>
              <Add sx={{color:"#fff"}}/>  Create
              </Button>
        }
      />
      <CardContent sx={{ padding: { xs: 1, sm: 2, md: 3 }}}>
        <RoleList
          roles={roles}
          onEdit={handleEdit}
          onDelete={handleDelete}
          page={page}
          limit={limit}
          total={totalRoles}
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
      <RoleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initialData={editingRole}
        fullWidth
        maxWidth="sm"
      />
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete role `{roleToDelete?.RoleName}`?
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
export default RoleMaster;
