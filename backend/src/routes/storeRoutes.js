import express from "express";
import { getAllStores, getStoreById, getStoreProfile, updateStore, deleteStore, searchStores } from "../controllers/storeController.js";

const router = express.Router();

router.get("/", getAllStores);
router.get("/search", searchStores);
router.get("/:id", getStoreById);
router.get("/:id/profile", getStoreProfile);
router.put("/:id", updateStore);
router.delete("/:id", deleteStore);

export default router;
