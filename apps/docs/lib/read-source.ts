import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Reads a source file from the docs app so a page can show the exact code
 * it is rendering. Registry imports are rewritten to the path a consumer
 * would use after installing the components.
 */
export async function readSource(relativePath: string): Promise<string> {
  const source = await fs.readFile(
    path.join(process.cwd(), relativePath),
    "utf8",
  );
  return source.replaceAll("@/registry/default/ui/", "@/components/ui/");
}
