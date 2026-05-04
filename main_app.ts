// src/app.ts
import express from "express";
import { loggerMiddleware } from "./loggerMiddleware";

const app = express();

// Apply middleware globally
app.use(loggerMiddleware);

app.get("/users", (req, res) => {
  res.json({ message: "User list fetched" });
});

app.post("/users", (req, res) => {
  res.status(201).json({ message: "User created" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});