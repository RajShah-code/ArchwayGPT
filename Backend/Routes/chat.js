import express from "express";
import { randomUUID } from "node:crypto";
import rateLimit from "express-rate-limit";
import Thread from "../Models/thread.js";
import { getAIResponse } from "../Utils/AI.js";
import { authenticateJWT } from "../Utils/authMiddleware.js";

const router = express.Router();

const MAX_MESSAGE_LENGTH = 8000;
const MAX_TITLE_LENGTH = 80;

// Every route below requires a valid token. All queries are scoped to
// req.user._id, so users can never see or change each other's threads.
router.use(authenticateJWT);

const chatLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    keyGenerator: (req) => req.user._id.toString(),
    message: { error: "You're sending messages too quickly. Wait a minute and try again." },
});

// What users see when the model provider fails. Nothing is saved in these
// cases, so the client can safely retry.
const AI_FAILURES = {
    quota: {
        status: 503,
        error: "The AI service has reached its usage limit, so replies are unavailable right now. Try again later.",
    },
    timeout: {
        status: 504,
        error: "The assistant took too long to answer. Try again.",
    },
    config: {
        status: 503,
        error: "The AI service isn't configured correctly. Replies are unavailable until it's fixed.",
    },
    upstream: {
        status: 502,
        error: "The assistant couldn't respond right now. Try again in a moment.",
    },
};

const makeTitle = (message) => {
    const singleLine = message.replace(/\s+/g, " ").trim();
    return singleLine.length > MAX_TITLE_LENGTH
        ? `${singleLine.slice(0, MAX_TITLE_LENGTH - 1).trimEnd()}…`
        : singleLine;
};

// List the current user's threads (titles only, newest first)
router.get("/thread", async (req, res) => {
    try {
        const threads = await Thread.find({ user: req.user._id })
            .select("threadId title createdAt updatedAt -_id")
            .sort({ updatedAt: -1 })
            .lean();
        res.json(threads);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch threads" });
    }
});

// Messages of one of the current user's threads
router.get("/thread/:threadId", async (req, res) => {
    try {
        const thread = await Thread.findOne({
            threadId: req.params.threadId,
            user: req.user._id,
        }).lean();

        if (!thread) {
            return res.status(404).json({ error: "Thread not found" });
        }

        res.json(thread.messages);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch chat" });
    }
});

router.delete("/thread/:threadId", async (req, res) => {
    try {
        const deletedThread = await Thread.findOneAndDelete({
            threadId: req.params.threadId,
            user: req.user._id,
        });

        if (!deletedThread) {
            return res.status(404).json({ error: "Thread not found" });
        }

        res.status(200).json({ success: "Thread deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to delete thread" });
    }
});

router.post("/chat", chatLimiter, async (req, res) => {
    const { threadId } = req.body;
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";

    if (!message) {
        return res.status(400).json({ error: "Message can't be empty." });
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
        return res
            .status(400)
            .json({ error: `Message is too long. Keep it under ${MAX_MESSAGE_LENGTH} characters.` });
    }
    if (threadId !== undefined && threadId !== null && typeof threadId !== "string") {
        return res.status(400).json({ error: "Invalid thread id." });
    }

    try {
        let thread;

        if (threadId) {
            // Only continue threads the current user owns. Clients can't choose
            // ids for new threads, which prevents collisions and hijacking.
            thread = await Thread.findOne({ threadId, user: req.user._id });
            if (!thread) {
                return res.status(404).json({ error: "Thread not found" });
            }
        } else {
            thread = new Thread({
                threadId: randomUUID(),
                user: req.user._id,
                title: makeTitle(message),
                messages: [],
            });
        }

        thread.messages.push({ role: "user", content: message });

        let assistantReply;
        try {
            assistantReply = await getAIResponse(thread.messages);
        } catch (err) {
            console.error("AI request failed:", err.message);
            const { status, error } = AI_FAILURES[err.code] || AI_FAILURES.upstream;
            return res.status(status).json({ error });
        }

        thread.messages.push({ role: "assistant", content: assistantReply });
        await thread.save();

        res.json({
            threadId: thread.threadId,
            title: thread.title,
            reply: assistantReply,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Something went wrong. Try again." });
    }
});

export default router;
