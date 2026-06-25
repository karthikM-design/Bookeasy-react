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
export const getCompany = async (req, res) => {
  
  const {
    search = "",
    page = 1,
    limit = 5,
    sortField = "CompanyName",
    sortDirection = "asc",
  } = req.query;

  const skip = (Number(page) - 1) * Number(limit);
  const take = Number(limit);

  try {
    
    const [company, total] = await Promise.all([
      prisma.M_CompanyMaster.findMany({
        where: {
          CompanyName: { contains: search, mode: "insensitive" },
        },
        orderBy: { [sortField]: sortDirection },
        skip,
        take,
      }),
      prisma.M_CompanyMaster.count({
        where: { CompanyName: { contains: search, mode: "insensitive" } },
      }),
    ]);

    res.json({ company, total });
  } catch (err) {
    backendLogger.error("Failed to fetch company", { stack: err.stack });
    res.status(500).json({ error: err.message });
  }
};


// Create new company
export const createCompany = async (req, res) => {
  try {
   
    const { CompanyCode, CompanyName, IsActive, CreatedBy } = req.body;
    const newCompany = await prisma.M_CompanyMaster.create({
      data: {
        CompanyCode,
        CompanyName,
        IsActive:1,
        CreatedDate: new Date(),   // optional if you want auto
        CreatedBy:req.user.name, 
      },
    });
    res.json(newCompany);
  } catch (err) {
    if (err.code === "P2002") {
      // Prisma unique constraint error
      res.status(400).json({ error: "Company name already exists" });
    } else {
      backendLogger.error("Failed to create company", { stack: err.stack });
      res.status(500).json({ error: err.message });
    }
  }
};

// Update Company
export const updateCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const { CompanyCode, CompanyName, IsActive } = req.body;
    const updatedCompany = await prisma.M_CompanyMaster.update({
      where: { Id: Number(id) },
      data: { CompanyCode, CompanyName, IsActive, ModifiedDate: new Date(), 
        ModifiedBy: req.user.name,

       },
    });
    res.json(updatedCompany);
  } catch (err) {
    if (err.code === "P2002") {
      // Prisma unique constraint error
      res.status(400).json({ error: "Company name already exists" });
    } else {
      backendLogger.error("Failed to update company", { stack: err.stack });
      res.status(500).json({ error: err.message });
    }
  }
};

// Delete role
export const deleteCompany = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.M_CompanyMaster.delete({
      where: { Id: Number(id) },
    });
    res.json({ message: "Company deleted successfully" });
  } catch (err) {
    backendLogger.error("Failed to delete company", { stack: err.stack });
    res.status(500).json({ error: err.message });
  }
};

// // 🔹 Lazy load dropdown
// export const getRolesDropdown = async (req, res) => {
//   const { search = "", page = 1, limit = 20 } = req.query;
//   const offset = (Number(page) - 1) * Number(limit);

//   try {
//     const where = search
//       ? { RoleName: { contains: search, mode: "insensitive" } }
//       : {};

//     const [roles, total] = await Promise.all([
//       prisma.M_CompanyMaster.findMany({
//         where,
//         skip: offset,
//         take: Number(limit),
//         orderBy: { RoleName: "asc" },
//       }),
//       prisma.m_RoleMaster.count({ where }),
//     ]);

//     res.json({ roles, total });
//   } catch (err) {
//     backendLogger.error("Failed to get role drop down", { stack: err.stack });
//     res.status(500).json({ error: err.message });
//   }
// };