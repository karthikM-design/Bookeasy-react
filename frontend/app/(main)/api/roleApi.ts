import axios from "axios";

const API_URL = "http://localhost:5000/api/roles";

export interface Role {
  RoleId?: number;
  RoleName: string;
}

export const getRoles = async (): Promise<Role[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createRole = async (role: Role) => {
  return await axios.post(API_URL, role);
};

export const updateRole = async (role: Role) => {
  return await axios.put(`${API_URL}/${role.RoleId}`, role);
};

export const deleteRole = async (id: number) => {
  return await axios.delete(`${API_URL}/${id}`);
};


