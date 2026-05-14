import express from "express";
import Thread from "../Models/thread.js";
import { getAIResponse } from "../Utils/AI.js";
import { authenticateJWT } from "../Utils/authMiddleware.js";

const router = express.Router();

//test
router.post("/test", async(req, res) => {
    try {
        const threadId = `test-${Date.now()}`;
        const thread = new Thread({
            threadId,
            title: "Testing New Thread2",
            messages: [
                {
                    role: "user",
                    content: "Hello, this is a test message",
                },
                {
                    role: "assistant",
                    content: "Hello! This is a test response from the assistant.",
                },
            ],
        });

        const response = await thread.save();
        res.send(response);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to save in DB"});
    }
});

//Get all threads
router.get("/thread", authenticateJWT, async(req, res) => {
    try {
        const threads = await Thread.find({}).sort({updatedAt: -1});
        //descending order of updatedAt...most recent data on top
        res.json(threads);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to fetch threads"});
    }
});

router.get("/thread/:threadId", authenticateJWT, async(req, res) => {
    const {threadId} = req.params;

    try {
        const thread = await Thread.findOne({threadId});

        if(!thread) {
            return res.status(404).json({error: "Thread not found"});
        }

        res.json(thread.messages);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to fetch chat"});
    }
});

router.delete("/thread/:threadId", authenticateJWT, async (req, res) => {
    const {threadId} = req.params;

    try {
        const deletedThread = await Thread.findOneAndDelete({threadId});

        if(!deletedThread) {
            return res.status(404).json({error: "Thread not found"});
        }

        res.status(200).json({success : "Thread deleted successfully"});

    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to delete thread"});
    }
});

router.post("/chat", authenticateJWT, async(req, res) => {
    const {threadId, message} = req.body;

    if(!message) {
        return res.status(400).json({error: "missing required field: message"});
    }

    try {
        const actualThreadId = threadId || `thread-${Date.now()}`;
        let thread = await Thread.findOne({threadId: actualThreadId});

        if(!thread) {
            //create a new thread in Db
            thread = new Thread({
                threadId: actualThreadId,
                title: message,
                messages: [{role: "user", content: message}]
            });
        } else {
            thread.messages.push({role: "user", content: message});
        }

        const assistantReply = await getAIResponse(message);

        thread.messages.push({role: "assistant", content: assistantReply});
        thread.updatedAt = new Date();

        await thread.save();
        res.json({threadId: actualThreadId, reply: assistantReply});
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "something went wrong"});
    }
});

export default router;
