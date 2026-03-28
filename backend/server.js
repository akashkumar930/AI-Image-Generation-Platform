import "dotenv/config";

import express from "express";
import cors from "cors";
import connectDB from "./lib/db.js";
import userRouter from "./routes/user.routes.js";
import imageRouter from "./routes/image.routes.js";
import { verifyUser } from "./midllewares/verify-user.js";

const PORT = Number(process.env.PORT) || 4000;
const app = express();

// ── General middleware ─────────────────────────────────────────────────────────
app.use(express.json());
app.use(cors({ origin: "*" }));

// ── Routes ────────────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Server Health is OK!" });
});

app.use("/api/auth", userRouter);
app.use("/api/images", verifyUser, imageRouter);

app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server is started on http://localhost:${PORT}`);
});
