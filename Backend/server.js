import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import passport from "passport";
import { getAIResponse } from "./Utils/AI.js";
import "./Utils/auth.js";
import chatRoutes from "./Routes/chat.js";
import userRoutes from "./Routes/user.js";

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(passport.initialize());

app.use("/api", chatRoutes);
app.use("/auth", userRoutes);

async function startServer() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is not set");
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log("MongoDB connected");

        app.listen(PORT, () => {
            console.log(`server running on ${PORT}`);
        });
    } catch (err) {
        console.error("Failed to connect to MongoDB:", err);
        process.exit(1);
    }
}

startServer();

app.post("/test", async (req, res) => {
    try {
        const reply = await getAIResponse("Exaplain the time complexity concept?");
        res.json({ reply });
    } catch (err) {
        const message = err?.message || "Failed to generate response.";
        res.status(500).json({ error: message });
    }
});
