#!/usr/bin/env node
// Page length: every tracked .md and .mdx page is at most 400 tokens.
// Tokens = ceil(characters / 4) of the whole file, after figure embeds are
// removed: `![alt](src)`, `<img ...>` and `<picture>...</picture>`. A picture
// is not text a reader or an agent has to read, so it does not count.
// Node standard library only.
//
// Not checked, each for one reason:
//   CHANGELOG*       release-please writes it; nobody edits it by hand.
//   LICENSE*, LICENCE*, THIRD-PARTY*  legal texts, fixed by their source.
//   node_modules/    vendored third-party files.
//   .claude/skills/, .agents/skills/  skills installed by `npx skills add`,
//                    generated copies owned by their upstream.
//
//   node scripts/check-page-length.mjs [--max N]
//
// Exits 1 when a page is over the limit, and names each with its count.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const i = args.indexOf("--max");
const max = i >= 0 ? Number(args[i + 1]) : 400;
const skip =
  /(^|\/)(CHANGELOG|LICEN[CS]E|THIRD-PARTY)[^/]*$|(^|\/)node_modules\/|(^|\/)\.(claude|agents)\/skills\//i;

const figures = /<picture[\s>][\s\S]*?<\/picture>|<img\b[^>]*>|!\[[^\]]*\]\([^)]*\)/gi;
const tokens = (text) => Math.ceil(text.replace(figures, "").length / 4);

const files = execFileSync("git", ["ls-files", "*.md", "*.mdx"], {
  encoding: "utf8",
})
  .split("\n")
  .filter((f) => f && !skip.test(f));

let over = 0;
for (const f of files) {
  const n = tokens(readFileSync(f, "utf8"));
  if (n > max) {
    over++;
    console.log(`${f}: ${n} tokens, over ${max}: cut it or split it by topic`);
  }
}
console.log(`${files.length} pages checked, ${over} over ${max} tokens`);
process.exit(over ? 1 : 0);
