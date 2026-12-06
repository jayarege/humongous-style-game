// Runs a TypeScript tool through Vite, so it can import game code that uses Vite features (import.meta.glob finds the
// industry worlds).   node tools/vite-run.mjs tools/export-dialogue.ts
import { createServer } from "vite";

const file = process.argv[2];
if (!file) throw new Error("usage: node tools/vite-run.mjs <file.ts>");
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error", optimizeDeps: { noDiscovery: true } });
try {
    await server.ssrLoadModule(`/${file}`);
} finally {
    await server.close();
}
