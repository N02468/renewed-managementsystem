import express from "express";
import crypto from "crypto";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import dishRoutes from "./routes/DishRoutes.js";
import tokenRoutes from "./routes/tokenRoutes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/dishes", dishRoutes);
app.use("/api/tokens", tokenRoutes);
app.use("/api/auth", authRoutes);

// -------------------------------
// FIXED: Mongoose Connection
// -------------------------------
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB Atlas");
  } catch (error) {
    console.log("Error Connecting to MongoDB:", error);
  }
}

connectDB();

// -------------------------------
// Test Route
// -------------------------------
app.get("/", (req, res) => {
  console.log("Hello World!");
  res.send("Hello World!");
});

// -------------------------------
// Server Start
// -------------------------------
const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);

// -------------------------------
// FIXED: Crypto Encryption
// -------------------------------
const secret = process.env.TOKEN_SECRET;

// Encrypt Token
export function encryptToken(data) {
  const json = JSON.stringify(data);
  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    crypto.createHash("sha256").update(secret).digest(),
    Buffer.alloc(16, 0) // Initialization vector
  );
  let encrypted = cipher.update(json, "utf8", "hex");
  encrypted += cipher.final("hex");
  return encrypted;
}

// Decrypt Token
export function decryptToken(encryptedToken) {
  const decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    crypto.createHash("sha256").update(secret).digest(),
    Buffer.alloc(16, 0)
  );
  let decrypted = decipher.update(encryptedToken, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return JSON.parse(decrypted);
}
