import express from "express";
import { getAllStoresAndItems } from "../controllers/homeController.js";
import { getAllItems, getItemById } from "../controllers/productController.js";

const router = express.Router();

router.get("/", getAllStoresAndItems);
router.get("/items", getAllItems);
router.get("/items/:id", getItemById);

export default router;

