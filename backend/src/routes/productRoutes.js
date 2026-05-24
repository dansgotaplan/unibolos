import express from "express";
import { getAllItems, getItemById, createItem, updateItem, deleteItem, getItemsByStore, filterItems } from "../controllers/productController.js";

const router = express.Router();

router.get("/", getAllItems);
router.get("/filter", filterItems);
router.get("/:id", getItemById);
router.get("/store/:storeId", getItemsByStore);
router.post("/", createItem);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);

export default router;
