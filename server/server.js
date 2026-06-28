import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import http from "http";
import { initSocket } from "./socket/socketServer.js";

import authRoutes from "./routes/authRoutes.js";
import propertyRoutes from "./routes/propertyRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import purchaseRoutes from "./routes/purchaseRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import predictRoutes from "./routes/predictRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/wishlist",wishlistRoutes);
app.use("/api/purchase",purchaseRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api", predictRoutes);

app.get("/", (req, res) => {
  res.send("Real Estate API Running");
});

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

initSocket(server);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});