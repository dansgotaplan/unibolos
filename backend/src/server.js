import express from "express";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.configDotenv();

const app = express();
const PORT = process.env.PORT || 5001

app.use(express.json());

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started on port: ${PORT}`);
    });
});