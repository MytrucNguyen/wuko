import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";

const UI_IMPORT =
  /import\s*\{([^}]*)\}\s*from\s*"@\/(?:registry\/default|components)\/ui\/[^"]+";\n?/g;

/**
 * Rewrites the docs app's per-file component imports into the single
 * `from "wuko-ui"` import a consumer writes.
 */
export function toPackageImports(source: string): string {
  const names: string[] = [];
  for (const match of source.matchAll(UI_IMPORT)) {
    for (const name of match[1].split(",")) {
      const trimmed = name.trim();
      if (trimmed && !names.includes(trimmed)) names.push(trimmed);
    }
  }
  if (names.length === 0) return source;

  const sorted = names.sort((a, b) =>
    a.replace(/^type /, "").localeCompare(b.replace(/^type /, "")),
  );
  const oneLine = `import { ${sorted.join(", ")} } from "wuko-ui";\n`;
  const merged =
    oneLine.length <= 81
      ? oneLine
      : `import {\n${sorted.map((name) => `  ${name},`).join("\n")}\n} from "wuko-ui";\n`;

  let placed = false;
  return source.replace(UI_IMPORT, () => {
    if (placed) return "";
    placed = true;
    return merged;
  });
}

/**
 * Reads a source file from the docs app so a page can show the exact code
 * it is rendering, with imports as a consumer of the package would write them.
 */
export async function readSource(relativePath: string): Promise<string> {
  const source = await fs.readFile(
    path.join(process.cwd(), relativePath),
    "utf8",
  );
  return toPackageImports(source);
}
