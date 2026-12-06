import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const PHASER_CDN = "https://cdnjs.cloudflare.com/ajax/libs/phaser/3.90.0/phaser.min.js";

export default defineConfig(({ mode }) => ({
    // Relative base so the build works on GitHub Pages under /humongous-style-game/.
    base: "./",
    build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 2000 },
    resolve: {
        alias: {
            "@caper": fileURLToPath(new URL("./engine/mod.js", import.meta.url)),
            // The Claude artifact build loads Phaser from cdnjs (see src/phaserGlobal.ts).
            ...(mode === "artifact" ? { phaser: fileURLToPath(new URL("./src/phaserGlobal.ts", import.meta.url)) } : {}),
        },
        // The engine and the game must share one Phaser runtime.
        dedupe: ["phaser"],
    },
    plugins:
        mode === "artifact"
            ? [{ name: "phaser-cdn", transformIndexHtml: () => [{ tag: "script", attrs: { src: PHASER_CDN }, injectTo: "head-prepend" }] }]
            : [],
    server: { port: 5173 },
    test: { include: ["src/**/*.test.ts"] },
}));
