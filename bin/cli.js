#!/usr/bin/env node
// free signals: https://194-242-56-10.sslip.io/m/gh

import { existsSync, copyFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);

const hasFlag = (flag) => args.includes(flag);

if (hasFlag("--help") || hasFlag("-h")) {
  console.log(`
🤖 LLM Trader — Free AI-Powered Trading Agent

Usage:
  llm-trader                 Run a single trading session
  llm-trader --continuous    Run continuously during market hours
  llm-trader --interval=60   Set interval in minutes (continuous mode)
  llm-trader --help          Show this help message

Setup:
  1. Create a .env file with OPENCODE_API_KEY and ALPACA_API_KEY
  2. Run: llm-trader --continuous

Learn more: https://github.com/Parithosh-Varma/llm_trader-opencode
`);
  process.exit(0);
}

if (hasFlag("--version") || hasFlag("-v")) {
  const pkg = JSON.parse(await import("fs").then(fs => fs.readFileSync(resolve(__dirname, "../package.json"), "utf-8")));
  console.log(`llm-trader v${pkg.version}`);
  process.exit(0);
}

// Check for .env in current directory or prompt user
if (!existsSync(".env") && !process.env.OPENCODE_API_KEY) {
  console.error("❌ No .env file found in current directory.");
  console.error("\nCreate one with:");
  console.error("  cat > .env << 'EOF'");
  console.error("  OPENCODE_API_KEY=your_key");
  console.error("  ALPACA_API_KEY=your_key_id");
  console.error("  ALPACA_SECRET_KEY=your_secret");
  console.error("  MODEL=x-preview-f-free");
  console.error("  PROFILE_NAME=opencode");
  console.error("  ALPACA_BASE_URL=https://paper-api.alpaca.markets");
  console.error("  EOF");
  console.error("\nThen run: llm-trader --continuous");
  process.exit(1);
}

// Launch the agent
const agentPath = resolve(__dirname, "../src/agent.ts");

try {
  const { execSync } = await import("child_process");
  const tsxBin = resolve(__dirname, "../node_modules/.bin/tsx");
  const cmd = hasFlag("--continuous")
    ? `${tsxBin} ${agentPath} --continuous ${args.filter(a => a.startsWith("--interval")).join(" ")}`
    : `${tsxBin} ${agentPath}`;
  
  execSync(cmd, { stdio: "inherit", cwd: process.cwd() });
} catch (error) {
  if (error.status !== undefined && error.status !== 0) {
    process.exit(error.status);
  }
}
