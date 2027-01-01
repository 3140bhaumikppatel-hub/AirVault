import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.js";

const app = express();
const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:5173").split(",").map((origin) => origin.trim());

app.use(cors({ origin: (origin, callback) => !origin || allowedOrigins.includes(origin) ? callback(null, true) : callback(new Error("Origin not allowed by CORS")), credentials: true }));
app.use(cookieParser());
app.use(express.json({ limit: "10kb" }));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many requests. Try again later." },
}));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "AirVault API", timestamp: new Date().toISOString() }));
app.use("/api/auth", authRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error?.code === 11000) return res.status(409).json({ message: "An account with this email already exists." });
  return res.status(error.status || 500).json({ message: error.message || "Internal server error." });
});

export default app;
