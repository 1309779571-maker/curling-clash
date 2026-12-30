// Curling Clash build dossier (Node 22, stdlib only)
import { cpSync, mkdirSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
cpSync("game", join(out, "game"), { recursive: true });
try { cpSync("screenshots", join(out, "screenshots"), { recursive: true }); } catch {}
const files: string[] = [];
const walk = (d: string) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } };
walk("game");
writeFileSync(join(out, "dossier.json"), JSON.stringify({ title: "Curling Clash", files: files.sort() }, null, 2));
console.log("dossier written", files.length);
