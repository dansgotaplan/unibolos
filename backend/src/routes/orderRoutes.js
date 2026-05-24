import express from "express";
import { createOrder, getOrderById, getOrdersByClient, getOrdersByStore, updateOrderStatus, addOrderReview } from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/:id", getOrderById);
router.get("/client/:clientId", getOrdersByClient);
router.get("/store/:storeId", getOrdersByStore);
router.put("/:id/status", updateOrderStatus);
router.put("/:id/review", addOrderReview);

export default router;
