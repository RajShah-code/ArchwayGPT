import "dotenv/config";
import dns from "node:dns";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import passport from "passport";
import "./Utils/auth.js";
import chatRoutes from "./Routes/chat.js";
import userRoutes from "./Routes/user.js";

// mongodb+srv:// URIs need an SRV DNS lookup, which Node does with its own
// resolver. On some Windows networks (e.g. a router that only advertises a
// link-local IPv6 DNS server) Node ends up with just 127.0.0.1 and the lookup
// fails with "querySrv ECONNREFUSED" even though the OS resolves it fine.
// DNS_SERVERS (comma-separated) overrides; otherwise fall back to public
// resolvers only when Node has nothing but loopback.
const dnsOverride = (process.env.DNS_SERVERS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
const onlyLoopbackDns = dns
    .getServers()
    .every((s) => s.startsWith("127.") || s === "::1");
if (dnsOverride.length || onlyLoopbackDns) {
    dns.setServers(dnsOverride.length ? dnsOverride : ["1.1.1.1", "8.8.8.8"]);
}

const app = express();
const PORT = process.env.PORT || 8080;

// Hosting platforms (Render, Railway) sit behind one proxy; needed for
// accurate client IPs in rate limiting.
app.set("trust proxy", 1);

app.use(helmet());
app.use(express.json({ limit: "100kb" }));
// CLIENT_URL may hold several comma-separated origins. Trailing slashes are
// stripped because browsers send the Origin header without one.
const allowedOrigins = (process.env.CLIENT_URL || "")
    .split(",")
    .map((url) => url.trim().replace(/\/+$/, ""))
    .filter(Boolean);
if (process.env.NODE_ENV !== "production") {
    allowedOrigins.push("http://localhost:5173");
}

app.use(
    cors({
        origin: allowedOrigins,
        credentials: true,
    })
);

app.use(passport.initialize());

app.get("/health", (req, res) => res.json({ status: "ok" }));
// Registered before the /api router, which requires a token. Reports the
// database connection without calling the AI model, so it is cheap to poll.
app.get("/api/health", (req, res) => {
    const db = mongoose.connection.readyState === 1 ? "connected" : "disconnected";
    res.json({ status: "ok", db });
});
app.use("/api", chatRoutes);
app.use("/auth", userRoutes);

app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    if (err?.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Invalid JSON body" });
    }
    if (err?.type === "entity.too.large") {
        return res.status(413).json({ error: "Request is too large" });
    }
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
});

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
