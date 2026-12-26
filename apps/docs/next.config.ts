import { readFileSync } from "node:fs";
import path from "node:path";

import type { NextConfig } from "next";

// The site shows the published package's version in the header, hero and
// footer. Read it from the package itself so a release never leaves it stale.
const { version } = JSON.parse(
  readFileSync(path.join(process.cwd(), "../../packages/wuko/package.json"), "utf8"),
) as { version: string };

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ["shiki"],
  env: {
    NEXT_PUBLIC_WUKO_VERSION: version,
  },
};

export default nextConfig;
