import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * Feather is the only icon set.
 *
 * Two ways an icon set creeps back in: an import from another icon
 * package, or a hand-drawn inline `<svg>` that is an icon in all but name.
 * Both are checked over the shipped source. Both fail the build, with the
 * file and line, so the fix is one look away.
 */

const SRC = fileURLToPath(new URL("..", import.meta.url));
const ICONS_DIR = `components${sep}icons${sep}`;

const FOREIGN_ICON_PACKAGES = [
  /lucide/,
  /react-icons/,
  /@heroicons\//,
  /heroicons/,
  /@mui\/icons/,
  /@tabler\/icons/,
  /@phosphor-icons\//,
  /@fortawesome\//,
  /@radix-ui\/react-icons/,
  /@ant-design\/icons/,
  /@carbon\/icons/,
  /@iconify/,
  /@remixicon/,
  /remixicon/,
  /bootstrap-icons/,
  /@primer\/octicons/,
  /@mdi\//,
  /material-icons/,
  /@material-symbols/,
  /@phosphor/,
  /@untitledui/,
  /@fluentui\/react-icons/,
  /@ionic\/.*icons/,
  /ionicons/,
  /simple-icons/,
  /@svgr\//,
];

/**
 * Files that may hold an inline `<svg>` outside the icons module, with the
 * reason. An icon belongs in `components/icons`; these draw something that
 * is not an icon.
 */
const INLINE_SVG_ALLOWED: Record<string, string> = {
  [`components${sep}status${sep}state-mark.tsx`]:
    "The parameterised status-glyph system: shapes drawn from a state, not Feather icons.",
  [`components${sep}primitives${sep}side-nav.stories.tsx`]:
    "Stand-in shapes for a consumer's own icons, so the rail is shown with varied glyphs.",
};

function sourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...sourceFiles(full));
    else if (/\.(tsx?|mdx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function importSpecifiers(text: string): { specifier: string; line: number }[] {
  const found: { specifier: string; line: number }[] = [];
  const re = /(?:from\s+|import\s*\(\s*|import\s+|require\s*\(\s*)["']([^"']+)["']/g;
  for (const m of text.matchAll(re)) {
    const line = text.slice(0, m.index).split("\n").length;
    found.push({ specifier: m[1] as string, line });
  }
  return found;
}

describe("the only icon set is Feather", () => {
  const files = sourceFiles(SRC).filter((f) => !f.endsWith("icon-sources.test.ts"));

  it("imports no other icon package", () => {
    const offenders: string[] = [];
    for (const file of files) {
      for (const { specifier, line } of importSpecifiers(readFileSync(file, "utf8"))) {
        if (FOREIGN_ICON_PACKAGES.some((re) => re.test(specifier))) {
          offenders.push(`${relative(SRC, file)}:${line} imports "${specifier}"`);
        }
      }
    }
    expect(offenders, "failed: use the Feather icons in components/icons").toEqual([]);
  });

  it("draws no inline <svg> outside the icons module", () => {
    const offenders: string[] = [];
    for (const file of files) {
      const rel = relative(SRC, file);
      if (rel.startsWith(ICONS_DIR) || rel in INLINE_SVG_ALLOWED) continue;
      const lines = readFileSync(file, "utf8").split("\n");
      lines.forEach((text, i) => {
        if (/<svg[\s>]/.test(text)) offenders.push(`${rel}:${i + 1}`);
      });
    }
    expect(offenders, "failed: add the icon to components/icons instead").toEqual([]);
  });

  it("keeps every allowance pointing at a file that still draws an <svg>", () => {
    for (const rel of Object.keys(INLINE_SVG_ALLOWED)) {
      const text = readFileSync(join(SRC, rel), "utf8");
      expect(/<svg[\s>]/.test(text), `failed: ${rel} no longer has an <svg>; drop its entry`).toBe(
        true,
      );
    }
  });
});
