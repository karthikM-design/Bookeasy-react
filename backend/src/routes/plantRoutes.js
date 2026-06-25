import express from "express";
import { getPlants, createPlant,updatePlant,deletePlant,getCompanyDropdown} from "../controllers/plantController.js";


const router = express.Router();

router.get("/", getPlants);
router.post("/", createPlant);
router.put("/:id", updatePlant);
router.delete("/:id", deletePlant);
router.get("/Companydropdown", getCompanyDropdown);

export default router;