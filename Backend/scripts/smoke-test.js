// End-to-end smoke test against a running ArchwayGPT API.
//
//   BASE_URL=https://archwaygpt.onrender.com node scripts/smoke-test.js
//
// Signs up a throwaway user, logs in, sends one chat message, checks for a
// non-empty AI reply, then deletes the user (and its thread). The user is
// deleted even if a later step fails. Exits with code 1 if any step fails.

import { randomBytes } from "node:crypto";

const BASE_URL = (process.env.BASE_URL || process.argv[2] || "http://localhost:8080").replace(/\/+$/, "");

// A sleeping Render instance can take about a minute to answer, and the AI
// reply can be slow too, so timeouts are generous.
const COLD_START_TIMEOUT_MS = 90_000;
const REQUEST_TIMEOUT_MS = 30_000;
const CHAT_TIMEOUT_MS = 90_000;

const id = randomBytes(4).toString("hex");
const user = {
    username: `smoke_${id}`,
    email: `smoke_${id}@example.com`,
    password: randomBytes(12).toString("base64url"),
};

let failures = 0;

async function request(method, path, { body, token, timeout = REQUEST_TIMEOUT_MS } = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        method,
        headers: {
            ...(body ? { "Content-Type": "application/json" } : {}),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(timeout),
    });
    const data = await res.json().catch(() => ({}));
    return { status: res.status, data };
}

async function step(name, fn) {
    const started = Date.now();
    try {
        const detail = await fn();
        const secs = ((Date.now() - started) / 1000).toFixed(1);
        console.log(`PASS  ${name} (${secs}s)${detail ? ` - ${detail}` : ""}`);
        return true;
    } catch (err) {
        failures += 1;
        console.log(`FAIL  ${name} - ${err.message}`);
        return false;
    }
}

function expect(condition, message) {
    if (!condition) throw new Error(message);
}

const describe = ({ status, data }) => `HTTP ${status}${data?.error ? `: ${data.error}` : ""}`;

async function main() {
    console.log(`Smoke testing ${BASE_URL} as ${user.username}\n`);

    let token = null;

    // Waits out a cold start before the timed steps, and checks the database.
    const healthy = await step("Health check", async () => {
        const res = await request("GET", "/api/health", { timeout: COLD_START_TIMEOUT_MS });
        expect(res.status === 200, describe(res));
        expect(res.data.db === "connected", `database is ${res.data.db}`);
        return "db connected";
    });

    if (healthy) {
        await step("Sign up", async () => {
            const res = await request("POST", "/auth/register", {
                body: { ...user, passwordConfirm: user.password },
            });
            expect(res.status === 201, describe(res));
            expect(res.data.token, "no token in response");
            token = res.data.token;
        });
    }

    if (token) {
        const loggedIn = await step("Log in", async () => {
            const res = await request("POST", "/auth/login", {
                body: { username: user.username, password: user.password },
            });
            expect(res.status === 200, describe(res));
            expect(res.data.token, "no token in response");
            token = res.data.token;
        });

        if (loggedIn) {
            await step("Chat reply", async () => {
                const res = await request("POST", "/api/chat", {
                    token,
                    body: { message: "Reply with the single word: pong" },
                    timeout: CHAT_TIMEOUT_MS,
                });
                expect(res.status === 200, describe(res));
                const reply = typeof res.data.reply === "string" ? res.data.reply.trim() : "";
                expect(reply, "reply was empty");
                return `"${reply.length > 60 ? `${reply.slice(0, 60)}…` : reply}"`;
            });
        }

        await step("Delete user", async () => {
            const res = await request("DELETE", "/auth/account", { token });
            expect(res.status === 200, describe(res));
        });
    }

    console.log(failures ? `\n${failures} step(s) failed` : "\nAll steps passed");
    process.exitCode = failures ? 1 : 0;
}

main().catch((err) => {
    console.error("Smoke test crashed:", err);
    process.exitCode = 1;
});
