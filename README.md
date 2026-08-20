# local-agent-starter

An agent that runs on **your own computer** and is managed from an agent
harness hosted anywhere (agentstreet.app, your own Cloudflare account, or a
harness on the same machine).

## Use it

1. In the harness store, install **Local agent starter**.
2. Open its page. It shows one command — run it on the machine the agent
   should live on:

   ```
   npx agentstreet-connector --url wss://api.agentstreet.app/v1/connect --token hkt_… --run "node ./agent.mjs"
   ```

   (Clone this repo first so `./agent.mjs` exists, or point `--run` at your
   own agent.)
3. The page flips to **online**. Press **Run now**; the run happens on your
   machine and its events show up on the page.

## Make it yours

`agent.mjs` reads a `StartCommand` as JSON on stdin and prints one JSON event
per line on stdout:

```json
{ "type": "message-delta", "payload": { "text": "working…" } }
{ "type": "run-completed", "payload": { "summary": "done" } }
```

Replace its body with anything — a Playwright script against your own logged-in
browser, a shell pipeline, a local model. The connector relays whatever it
prints.
