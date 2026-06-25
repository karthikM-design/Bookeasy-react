import prisma from "../prismaClient.js";
import { backendLogger }  from "../Config/logger.js";
// Get all roles
// export const getRoles = async (req, res) => {
//   try {
//     const roles = await prisma.M_RoleMaster.findMany();
//     res.json(roles);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
export const getRoles = async (req, res) => {
  const {
    search = "",
    page = 1,
    limit = 5,
    sortField = "RoleName",
    sortDirection = "asc",
  } = req.query;
  const skip = (Number(page) - 1) * Number(limit);
  const take = Number(limit);
  try {  
    const [roles, total] = await Promise.all([
      prisma.m_RoleMaster.findMany({
        where: {
          RoleName: { contains: search, mode: "insensitive" },
        },
        orderBy: { [sortField]: sortDirection },
        skip,
        take,
      }),
      prisma.m_RoleMaster.count({
        where: { RoleName: { contains: search, mode: "insensitive" } },
      }),
    ]);
    res.json({ roles, total });
  } catch (err) {
    backendLogger.error("Failed to fetch roles", { stack: err.stack });
    res.status(500).json({ error: err.message });
  }
};
// Create new role
export const createRole = async (req, res) => {
  try {  
    const { RoleCode, RoleName, IsActive, CreatedBy } = req.body;
    const newRole = await prisma.M_RoleMaster.create({
      data: {
        RoleCode,
        RoleName,
        IsActive:1,
        CreatedDate: new Date(),   // optional if you want auto
        CreatedBy:req.user.name, 
      },
    });
    res.json(newRole);
  } catch (err) {
    if (err.code === "P2002") {
      // Prisma unique constraint error
      res.status(400).json({ error: "Role name already exists" });
    } else {
      backendLogger.error("Failed to create roles", { stack: err.stack });
      res.status(500).json({ error: err.message });
    }
  }
};
// Update role
export const updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { RoleCode, RoleName, IsActive } = req.body;
    const updatedRole = await prisma.M_RoleMaster.update({
      where: { RoleId: Number(id) },
      data: { RoleCode, RoleName, IsActive, ModifiedDate: new Date(), 
        ModifiedBy: req.user.name,
       },
    });
    res.json(updatedRole);
  } catch (err) {
    if (err.code === "P2002") {
      // Prisma unique constraint error
      res.status(400).json({ error: "Role name already exists" });
    } else {
      backendLogger.error("Failed to update roles", { stack: err.stack });
      res.status(500).json({ error: err.message });
    }
  }
};
// Delete role
export const deleteRole = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.M_RoleMaster.delete({
      where: { RoleId: Number(id) },
    });
    res.json({ message: "Role deleted successfully" });
  } catch (err) {
    backendLogger.error("Failed to delete roles", { stack: err.stack });
    res.status(500).json({ error: err.message });
  }
};
// 🔹 Lazy load dropdown
export const getRolesDropdown = async (req, res) => {
  const { search = "", page = 1, limit = 20 } = req.query;
  const offset = (Number(page) - 1) * Number(limit);
  try {
    const where = search
      ? { RoleName: { contains: search, mode: "insensitive" } }
      : {};
    const [roles, total] = await Promise.all([
      prisma.m_RoleMaster.findMany({
        where,
        skip: offset,
        take: Number(limit),
        orderBy: { RoleName: "asc" },
      }),
      prisma.m_RoleMaster.count({ where }),
    ]);
    res.json({ roles, total });
  } catch (err) {
    backendLogger.error("Failed to get role drop down", { stack: err.stack });
    res.status(500).json({ error: err.message });
  }
};