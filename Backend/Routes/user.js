import express from "express";
import User from "../Models/user.js";
import passport from "passport";
import { generateToken } from "../Utils/auth.js";
import { authenticateJWT } from "../Utils/authMiddleware.js";

const router = express.Router();

router.post("/register", async (req, res) => {
    const { username, email, password, passwordConfirm } = req.body;
    
    if (!username || !email || !password || !passwordConfirm) {
        return res.status(400).json({ error: "missing required fields" });
    }

    if (password !== passwordConfirm) {
        return res.status(400).json({ error: "passwords do not match" });
    }

    try {
        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        });

        if (existingUser) {
            return res.status(409).json({ error: "username or email already exists" });
        }

        const passwordHash = await User.hashPassword(password);
        const newUser = new User({
            username,
            email,
            passwordHash
        });

        await newUser.save();
        const token = generateToken(newUser._id);
        res.status(201).json({
            message: "User registered successfully",
            token,
            user: { id: newUser._id, username: newUser.username, email: newUser.email }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Registration failed" });
    }
});

router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "missing required fields" });
    }

    try {
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const token = generateToken(user._id);
        res.json({
            message: "Login successful",
            token,
            user: { id: user._id, username: user.username, email: user.email }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Login failed" });
    }
});

router.get("/profile", authenticateJWT, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json({
            id: user._id,
            username: user.username,
            email: user.email,
            createdAt: user.createdAt
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch profile" });
    }
});

export default router;