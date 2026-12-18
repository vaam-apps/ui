import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";

/** The page rule: at most 400 tokens (ceil(chars / 4)), figure embeds excluded. */
const script = fileURLToPath(new URL("../../scripts/check-page-length.mjs", import.meta.url));
const dirs: string[] = [];

function run(files: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), "pages-"));
  dirs.push(dir);
  execFileSync("git", ["init", "-q"], { cwd: dir });
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  execFileSync("git", ["add", "."], { cwd: dir });
  return spawnSync("node", [script], { cwd: dir, encoding: "utf8" });
}

// Few words, many characters: 1,604 chars = 401 tokens.
const page = (chars: number) => `${"a".repeat(chars - 1)}\n`;

afterEach(() => {
  for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
});

describe("check-page-length", () => {
  it("fails a 401-token page and names it with its count", () => {
    const r = run({ "long.md": page(1601) });
    expect(r.status).toBe(1);
    expect(r.stdout).toContain("long.md");
    expect(r.stdout).toContain("401 tokens");
  });

  it("passes a 400-token page that also holds a large picture", () => {
    const big = "x".repeat(5000);
    const figures = [
      `![alt](${big}.png)`,
      `<img src="${big}.png" alt="a">`,
      `<picture>\n<source srcset="${big}.webp">\n<img src="${big}.png">\n</picture>`,
    ].join("");
    // 1,599 text chars + the newline after them = 1,600 chars = 400 tokens.
    const r = run({ "ok.md": `${"a".repeat(1599)}\n${figures}` });
    expect(r.status, r.stdout).toBe(0);
  });
});
