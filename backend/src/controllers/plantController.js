import prisma from "../prismaClient.js";
import { backendLogger }  from "../Config/logger.js";

export const getPlants = async (req, res) => {
  
  const {
    search = "",
    page = 1,
    limit = 5,
    sortField = "PlantName",
    sortDirection = "asc",
  } = req.query;

  const skip = (Number(page) - 1) * Number(limit);
  const take = Number(limit);

  try {
    
    const [plants, total] = await Promise.all([
      prisma.m_PlantMaster.findMany({
        where: {
          CompanyCode: { contains: search, mode: "insensitive" },
          PlantCode: { contains: search, mode: "insensitive" },
          PlantName: { contains: search, mode: "insensitive" },
        },
        select: {
          PlantCode: true,
          PlantName: true,
          CompanyCode: true,
          Company: {
            select: {
              CompanyName: true, // 👈 only this field from company
            },
          },
        },
        orderBy: { [sortField]: sortDirection },
        skip,
        take,
      }),
      prisma.m_PlantMaster.count({
        
        where: { 
          CompanyCode: { contains: search, mode: "insensitive" },
          PlantCode: { contains: search, mode: "insensitive" },
          PlantName: { contains: search, mode: "insensitive" } ,
        },
        
      }),
    ]);

    const flattenedPlants = plants.map(p => ({
      PlantCode: p.PlantCode,
      PlantName: p.PlantName,
      CompanyName: p.Company?.CompanyName || "",
      CompanyCode:p.CompanyCode,
    }));
    res.json({ plants: flattenedPlants, total });
  } catch (err) {
    backendLogger.error("Failed to fetch plant name", { stack: err.stack });
    res.status(500).json({ error: err.message });
  }
};
// Create new plant
export const createPlant = async (req, res) => {
  try {
   
    const { PlantCode, PlantName,CompanyCode, TypeId,IsActive, CreatedBy } = req.body;
    const newPlant = await prisma.m_PlantMaster.create({
      data: {
        PlantCode,
        PlantName,
        CompanyCode,
        IsActive:1,
        TypeId:1,
        CreatedDate: new Date(),   // optional if you want auto
        CreatedBy:req.user.name, 
      },
    });
    res.json(newPlant);
  } catch (err) {
    if (err.code === "P2002") {
      // Prisma unique constraint error
      res.status(400).json({ error: "Plant name already exists" });
    } else {
      backendLogger.error("Failed to create plants", { stack: err.stack });
      res.status(500).json({ error: err.message });
    }
  }
};

// Update plant
export const updatePlant = async (req, res) => {
  try {
    const { id } = req.params;
    const { PlantCode, PlantName, CompanyCode,TypeId,IsActive } = req.body;
    const updatedPlant = await prisma.m_PlantMaster.update({
      where: { Id: Number(id) },
      data: { PlantCode, PlantName, CompanyCode,TypeId,IsActive, ModifiedDate: new Date(), 
        ModifiedBy: req.user.name,

       },
    });
    res.json(updatedPlant);
  } catch (err) {
    if (err.code === "P2002") {
      // Prisma unique constraint error
      res.status(400).json({ error: "Plant name already exists" });
    } else {
      backendLogger.error("Failed to update plants", { stack: err.stack });
      res.status(500).json({ error: err.message });
    }
  }
};

// Delete plant
export const deletePlant = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.m_PlantMaster.delete({
      where: { Id: Number(id) },
    });
    res.json({ message: "Plant deleted successfully" });
  } catch (err) {
    backendLogger.error("Failed to delete plants", { stack: err.stack });
    res.status(500).json({ error: err.message });
  }
};
// dropdown
export const getCompanyDropdown = async (req, res) => {
  const { search = "", page = 1, limit = 20, id } = req.query;
  const offset = (Number(page) - 1) * Number(limit);

  try {
    // 🔹 If fetching single company by ID or CompanyCode
    if (id) {
      const company = await prisma.m_CompanyMaster.findMany({
        where: {
          OR: [
            { Id: Number(id) || 0 },
            { CompanyCode: id },
          ],
        },
      });
      return res.json({ company, total: company.length });
    }

    // 🔹 Normal dropdown pagination
    const where = search
      ? { CompanyName: { contains: search, mode: "insensitive" } }
      : {};

    const [company, total] = await Promise.all([
      prisma.m_CompanyMaster.findMany({
        where,
        skip: offset,
        take: Number(limit),
        orderBy: { CompanyName: "asc" },
      }),
      prisma.m_CompanyMaster.count({ where }),
    ]);

    res.json({ company, total });
  } catch (err) {
    backendLogger.error("Failed to get company dropdown", { stack: err.stack });
    res.status(500).json({ error: err.message });
  }
};