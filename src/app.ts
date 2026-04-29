import express from "express";
import gameRoutes from "./games";

const app = express();

app.use(express.json());

// Base route
app.get("/", (req, res) => {
  res.send("Topup Game API is Running 🚀");
});

// Register All Game Routes
app.use("/api/v1/games", gameRoutes);

export default app;