import express from "express";
import { getCompany, createCompany,deleteCompany,updateCompany } from "../controllers/companycontroller.js";


const router = express.Router();

router.get("/", getCompany);
router.post("/", createCompany);
router.put("/:id", updateCompany);
router.delete("/:id", deleteCompany);
// router.get("/dropdown",  getRolesDropdown);

export default router;
