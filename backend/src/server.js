import express from "express";
import homeRoutes from "./routes/homeRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.configDotenv();

const app = express();
const PORT = process.env.PORT || 5001

app.use(express.json());

app.use("/", homeRoutes)

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started on port: ${PORT}`);
    });
});