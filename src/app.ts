import express from "express";
import path from "path";
import gameRoutes from "./games";

const app = express();

app.use(express.json());

// Serve static files from 'public' directory
app.use(express.static(path.join(__dirname, "../public")));

// Register All Game Routes
app.use("/api/v1/games", gameRoutes);

export default app;