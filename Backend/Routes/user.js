import express from "express";
import rateLimit from "express-rate-limit";
import User from "../Models/user.js";
import Thread from "../Models/thread.js";
import { generateToken } from "../Utils/auth.js";
import { authenticateJWT } from "../Utils/authMiddleware.js";

const router = express.Router();

const USERNAME_RE = /^[a-zA-Z0-9_]{3,30}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72; // bcrypt ignores bytes past 72

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: "Too many attempts. Wait 15 minutes and try again." },
});

const str = (value) => (typeof value === "string" ? value.trim() : "");

router.post("/register", authLimiter, async (req, res) => {
    const username = str(req.body.username);
    const email = str(req.body.email).toLowerCase();
    const { password, passwordConfirm } = req.body;

    if (!username || !email || !password || !passwordConfirm) {
        return res.status(400).json({ error: "Fill in every field." });
    }
    if (!USERNAME_RE.test(username)) {
        return res
            .status(400)
            .json({ error: "Username must be 3-30 characters: letters, numbers or underscores." });
    }
    if (!EMAIL_RE.test(email)) {
        return res.status(400).json({ error: "Enter a valid email address." });
    }
    if (typeof password !== "string" || password.length < PASSWORD_MIN || password.length > PASSWORD_MAX) {
        return res
            .status(400)
            .json({ error: `Password must be ${PASSWORD_MIN}-${PASSWORD_MAX} characters.` });
    }
    if (password !== passwordConfirm) {
        return res.status(400).json({ error: "Passwords don't match." });
    }

    try {
        const existingUser = await User.findOne({ $or: [{ username }, { email }] }).lean();
        if (existingUser) {
            return res.status(409).json({ error: "That username or email is already registered." });
        }

        const passwordHash = await User.hashPassword(password);
        const newUser = await User.create({ username, email, passwordHash });

        res.status(201).json({
            message: "Account created",
            token: generateToken(newUser._id),
            user: newUser.toPublicJSON(),
        });
    } catch (err) {
        if (err?.code === 11000) {
            return res.status(409).json({ error: "That username or email is already registered." });
        }
        console.error(err);
        res.status(500).json({ error: "Registration failed. Try again." });
    }
});

router.post("/login", authLimiter, async (req, res) => {
    // Accepts either a username or an email in the `username` field.
    const identifier = str(req.body.username);
    const { password } = req.body;

    if (!identifier || typeof password !== "string" || !password) {
        return res.status(400).json({ error: "Enter your username and password." });
    }

    try {
        const query = identifier.includes("@")
            ? { email: identifier.toLowerCase() }
            : { username: identifier };
        const user = await User.findOne(query).select("+passwordHash");

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ error: "Incorrect username or password." });
        }

        res.json({
            message: "Login successful",
            token: generateToken(user._id),
            user: user.toPublicJSON(),
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Login failed. Try again." });
    }
});

router.get("/profile", authenticateJWT, (req, res) => {
    res.json(req.user.toPublicJSON());
});

// Permanently removes the account and every thread it owns.
router.delete("/account", authenticateJWT, async (req, res) => {
    try {
        await Thread.deleteMany({ user: req.user._id });
        await User.deleteOne({ _id: req.user._id });
        res.json({ success: "Account deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to delete account" });
    }
});

export default router;
