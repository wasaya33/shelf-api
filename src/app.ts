import express from "express";

export const app = express();
app.use(express.json());

// Pehla route — foundation check
app.get("/health", (_req, res) => {
  res.json({
    success: true,
    data: { status: "ok", uptime: process.uptime() },
  });
});
