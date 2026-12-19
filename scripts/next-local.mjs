// Runs Next.js with the WebAssembly compiler, for PCs where Windows
// Application Control (Smart App Control) blocks the native compiler.
// Usage: node scripts/next-local.mjs dev|build|start [extra args]
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const wasmDir = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
const nextBin = require.resolve("next/dist/bin/next");
const [command = "dev", ...rest] = process.argv.slice(2);
const args = command === "start" ? [command, ...rest] : [command, "--webpack", ...rest];

const child = spawn(process.execPath, [nextBin, ...args], {
  stdio: "inherit",
  env: { ...process.env, NEXT_TEST_WASM_DIR: wasmDir },
});
child.on("exit", (code) => process.exit(code ?? 1));
