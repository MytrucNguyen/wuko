// Checks that every registry component follows the conventions in
// CONTRIBUTING.md. Run with `pnpm check:conventions`. It reads source text
// only; it does not execute components.
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { REGISTRY_ITEMS } from "@/lib/registry/items";

const DOCS_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const UI_DIR = path.join(DOCS_ROOT, "registry/default/ui");

/** Hard-coded colors that are deliberate. Keep this list short and explained. */
/** White text on --wuko-danger is the documented pairing (see THEMING.md). */
const ALLOWED_PALETTE_CLASSES = /\btext-white\b|bg-white shadow/g;

const ALLOWED_RAW_COLORS: Record<string, string[]> = {
  // Presence "away" stays amber in both themes; see the comment in the file.
  "avatar.tsx": ["#f59e0b"],
};
/** The scrim behind overlays is the same navy in both themes by design. */
const OVERLAY_SCRIM = /rgba\(15,23,42,0\.[46]\)/g;

const problems: string[] = [];
const report = (file: string, message: string) =>
  problems.push(`${file}: ${message}`);

function importedPackages(source: string): string[] {
  const names = new Set<string>();
  for (const match of source.matchAll(/from "([^"]+)"/g)) {
    const spec = match[1];
    if (spec.startsWith(".") || spec.startsWith("@/")) continue;
    if (spec === "react" || spec === "react-dom") continue;
    const parts = spec.split("/");
    names.add(spec.startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0]);
  }
  return [...names];
}

function localUiImports(source: string): string[] {
  return [...source.matchAll(/from "@\/components\/ui\/([^"]+)"/g)].map(
    (match) => match[1],
  );
}

async function main(): Promise<void> {
  const files = (await fs.readdir(UI_DIR)).filter((f) => f.endsWith(".tsx"));
  const itemsByFile = new Map(
    REGISTRY_ITEMS.flatMap((item) =>
      (item.files ?? []).map((f) => [path.basename(f.diskPath), item] as const),
    ),
  );

  for (const file of files.sort()) {
    const source = await fs.readFile(path.join(UI_DIR, file), "utf8");
    const item = itemsByFile.get(file);

    // 1. Every component file is a registry item.
    if (!item) {
      report(file, "not listed in lib/registry/items.ts");
      continue;
    }

    // 2. Declared dependencies match what the file imports, so a fresh
    //    install never ends up with an unresolved import.
    const declared = (item.dependencies ?? []).map((d) =>
      d.replace(/(?!^)@[^/]*$/, ""),
    );
    for (const pkg of importedPackages(source)) {
      if (!declared.includes(pkg)) {
        report(file, `imports "${pkg}" but the registry item does not list it`);
      }
    }
    const registryDeps = (item.registryDependencies ?? []).map((d) =>
      d.replace(/^.*\/r\//, "").replace(/\.json$/, "").replace(/^@wuko\//, ""),
    );
    for (const local of localUiImports(source)) {
      if (!registryDeps.includes(local)) {
        report(file, `imports ui/${local} but does not list it in registryDependencies`);
      }
    }

    // 3. className always goes through the tailwind-merge cn helper.
    if (/className/.test(source) && /\bcn\(/.test(source)) {
      if (!source.includes('from "tailwind-merge"')) {
        report(file, "has a cn() helper that does not use tailwind-merge");
      }
    }

    // 4. Client-only code is marked.
    const needsClient =
      /React\.use(State|Effect|Ref|Context|Memo|Id\b)|\buse(State|Effect|Ref)\(/.test(source) ||
      /from "(@radix-ui\/react-(?!slot)[^"]+|cmdk|sonner|recharts|input-otp|embla-carousel-react|react-day-picker|react-resizable-panels|@tanstack\/react-table)"/.test(source);
    const usesIdOnly =
      /React\.useId\(\)/.test(source) &&
      !/React\.use(State|Effect|Ref|Context|Memo)\b/.test(source) &&
      !/from "@radix-ui\/react-(?!slot)/.test(source);
    if (needsClient && !usesIdOnly && !source.startsWith('"use client";')) {
      report(file, 'uses hooks or a client library but is missing "use client"');
    }

    // 5. Every exported component has a displayName (re-exported primitives
    //    keep the library's own).
    for (const match of source.matchAll(
      /export (?:const|function) ([A-Z]\w+)(?:\s*=\s*React\.forwardRef|\s*[(<]|\s*:\s*React\.FC)/g,
    )) {
      const name = match[1];
      if (!source.includes(`${name}.displayName =`)) {
        report(file, `${name} has no displayName`);
      }
    }

    // 6. No literal asChild attribute: the shadcn CLI install transform
    //    strips it. Use {...{ asChild: true }}.
    if (/<[A-Za-z.]+[^>]*\sasChild(?=[\s>=])/.test(source.replace(/\{\.\.\.\{ asChild: true \}\}/g, ""))) {
      report(file, "uses a literal asChild attribute; spread it instead");
    }

    // 7. Colors come from tokens.
    const code = source
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/^\s*\/\/.*$/gm, "");
    const stripped = code.replace(OVERLAY_SCRIM, "");
    const allowed = ALLOWED_RAW_COLORS[file] ?? [];
    for (const match of stripped.matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\(/g)) {
      if (!allowed.includes(match[0])) {
        report(file, `hard-coded color ${match[0]}; use a --wuko-* token`);
      }
    }
    if (/\b(?:bg|text|border|ring|outline|fill|stroke)-(?:slate|gray|zinc|neutral|red|green|blue|teal|amber|white|black)\b/.test(
      code.replace(ALLOWED_PALETTE_CLASSES, ""),
    )) {
      report(file, "uses a raw Tailwind palette color; use a wuko token");
    }

    // 8. One focus treatment: an outline for buttons and controls, a border
    //    plus soft ring for text inputs. No offset rings.
    if (/ring-offset-|focus:ring-|focus:outline-none focus:ring/.test(source)) {
      report(file, "uses an offset or :focus ring; follow the focus styles in CONTRIBUTING.md");
    }
  }

  if (problems.length > 0) {
    console.error(`Convention check failed (${problems.length}):`);
    for (const problem of problems) console.error(`  - ${problem}`);
    process.exit(1);
  }
  console.log(`Convention check passed: ${files.length} component file(s).`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
