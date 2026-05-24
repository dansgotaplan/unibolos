import express from "express";
import { registerStore, loginStore, registerClient, loginClient } from "../controllers/authController.js";

const router = express.Router();

router.post("/store/register", registerStore);
router.post("/store/login", loginStore);
router.post("/client/register", registerClient);
router.post("/client/login", loginClient);

export default router;
