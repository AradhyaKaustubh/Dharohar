// Real-time screenshots through the Chrome DevTools protocol (headless --screenshot mode barely ticks
// requestAnimationFrame, so GSAP timelines look frozen there).
// usage: node cdp-shot.mjs steps.json
// steps.json: { "url": "...", "w": 1190, "h": 676, "out": "/abs/prefix", "steps": [ { "at": 1500, "js": "optional", "shot": true } ] }
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const cfg = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const CH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const port = 9400 + Math.floor(Math.random() * 400);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dh-cdp-"));
const proc = spawn(CH, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, `--window-size=${cfg.w},${cfg.h}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let list;
for (let i = 0; i < 50 && !list; i++) {
  try {
    list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  } catch (e) {
    await sleep(150);
  }
}
const page = list.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const logs = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  } else if (m.method === "Runtime.exceptionThrown") logs.push("EXCEPTION " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  else if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") logs.push("console.error " + m.params.args.map((a) => a.value ?? a.description).join(" "));
};
const send = (method, params = {}) =>
  new Promise((res) => {
    const i = ++id;
    pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params }));
  });

await send("Emulation.setDeviceMetricsOverride", { width: cfg.w, height: cfg.h, deviceScaleFactor: 1, mobile: false });
await send("Page.enable");
await send("Runtime.enable");
const t0 = Date.now();
await send("Page.navigate", { url: cfg.url });
let n = 0;
for (const s of cfg.steps) {
  const wait = s.at - (Date.now() - t0);
  if (wait > 0) await sleep(wait);
  if (s.js) {
    const r = await send("Runtime.evaluate", { expression: s.js, awaitPromise: true, returnByValue: true });
    console.log(`[${s.at}ms] js ->`, JSON.stringify(r.result?.result?.value ?? r.result?.exceptionDetails?.text ?? null));
  }
  if (s.shot !== false) {
    const r = await send("Page.captureScreenshot", { format: "png" });
    const f = `${cfg.out}-${String(++n).padStart(2, "0")}.png`;
    fs.writeFileSync(f, Buffer.from(r.result.data, "base64"));
  }
}
if (logs.length) console.log(logs.join("\n"));
ws.close();
proc.kill();
setTimeout(() => {
  try {
    fs.rmSync(dir, { recursive: true, force: true });
  } catch (e) {}
}, 500);
