import express from "express";
import { getRoles, createRole,deleteRole,updateRole,getRolesDropdown } from "../controllers/roleController.js";


const router = express.Router();

router.get("/", getRoles);
router.post("/", createRole);
router.put("/:id", updateRole);
router.delete("/:id", deleteRole);
router.get("/dropdown",  getRolesDropdown);

export default router;
