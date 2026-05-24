import express from "express";
import { getClientProfile, updateClientProfile, deleteClient } from "../controllers/clientController.js";

const router = express.Router();

router.get("/:id/profile", getClientProfile);
router.put("/:id", updateClientProfile);
router.delete("/:id", deleteClient);

export default router;
