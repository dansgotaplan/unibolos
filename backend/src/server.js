import express from "express";
import homeRoutes from "./routes/homeRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import storeRoutes from "./routes/storeRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import { corsMiddleware } from "./middleware/corsMiddleware.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.configDotenv();

const app = express();
const PORT = process.env.PORT || 5001

app.use(express.json());
app.use(corsMiddleware);

app.use("/", homeRoutes);
app.use("/auth", authRoutes);
app.use("/stores", storeRoutes);
app.use("/items", productRoutes);
app.use("/clients", clientRoutes);
app.use("/orders", orderRoutes);

app.use(errorHandler);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started on port: ${PORT}`);
    });
});