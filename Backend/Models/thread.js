import mongoose from "mongoose";

const msgSchema = new mongoose.Schema({
    role: {
        type: String,
        enum: ["user", "assistant"],
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
});

const threadSchema = new mongoose.Schema(
    {
        threadId: {
            type: String,
            required: true,
            unique: true,
        },
        // Owner of the thread. Every query must filter on this field so a
        // user can only ever read, write or delete their own conversations.
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },
        messages: [msgSchema],
    },
    { timestamps: true }
);

threadSchema.index({ user: 1, updatedAt: -1 });

export default mongoose.model("Thread", threadSchema);
