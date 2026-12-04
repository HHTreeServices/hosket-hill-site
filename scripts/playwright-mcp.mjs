// Starts the Playwright MCP server (a headless browser Claude can drive to look at the site).
// Cloud sessions provide Chrome at $CHROME_PATH, so use it there instead of downloading one.
import { spawn } from "node:child_process";

const args = ["-y", "@playwright/mcp@latest", "--headless", "--isolated"];
if (process.env.CHROME_PATH) args.push("--executable-path", process.env.CHROME_PATH);

// Windows can only start npx through the shell, so pass it one command line there.
const child =
  process.platform === "win32"
    ? spawn(`npx ${args.join(" ")}`, { stdio: "inherit", shell: true })
    : spawn("npx", args, { stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 0));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
