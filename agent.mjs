#!/usr/bin/env node
// The smallest agent a connector can run: reads the StartCommand from stdin,
// prints a few events as JSON lines, exits. Use it to prove a connector is
// wired before pointing it at something real.
//
//   npx agentstreet-connector --url ... --token ... --run "node examples/echo-agent.mjs"

import { hostname } from "node:os";

let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => (input += chunk));
process.stdin.on("end", () => {
  const command = JSON.parse(input);
  const say = (type, payload) => process.stdout.write(JSON.stringify({ type, payload }) + "\n");
  say("status-changed", { status: "working", host: process.platform });
  say("message-delta", { text: `hello from ${hostname()} — objective: ${JSON.stringify(command.input)}` });
  say("run-completed", { summary: "echoed the objective and exited" });
});

