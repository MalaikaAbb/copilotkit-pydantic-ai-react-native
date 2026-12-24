// ADDED: Copilot Runtime for the guide pages that show a Pydantic AI agent (port 8712). No React Native
// page wires its agent into the runtime; the wiring is the Backend section's "Connect AG-UI agents"
// (HttpAgent pointing at the agent server). One runtime per page, mounted at /<page-id>/api/copilotkit,
// each with the page's agent as `default` (the id every page's chat uses).
// Built like the quickstart's server.ts (createCopilotNodeListener, cors: true).
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

const AGENT_SERVER = process.env.AGENT_SERVER_URL ?? "http://localhost:8713";
const PAGES = [
  "frontend-tools",
  "tool-based",
  "tool-rendering",
  "shared-state",
  "agent-readonly",
  "human-in-the-loop",
  "use-interrupt",
  "headless-interrupts",
  "subagents",
  "programmatic-control",
];

type Listener = (req: IncomingMessage, res: ServerResponse) => unknown;
const listeners: [string, Listener][] = PAGES.map((page) => {
  const runtime = new CopilotRuntime({ agents: { default: new HttpAgent({ url: `${AGENT_SERVER}/${page}/` }) } });
  return [`/${page}/`, createCopilotNodeListener({ runtime, basePath: `/${page}/api/copilotkit`, cors: true }) as Listener];
});

const port = Number(process.env.PORT ?? 8712);
createServer((req, res) => {
  const hit = listeners.find(([prefix]) => (req.url ?? "").startsWith(prefix));
  if (hit) return hit[1](req, res);
  res.writeHead(req.url === "/" ? 200 : 404, { "content-type": "text/plain" });
  res.end(req.url === "/" ? "page runtimes: " + PAGES.join(", ") : "not found");
}).listen(port, () => console.log(`page runtimes listening at http://localhost:${port}/<page>/api/copilotkit`));
