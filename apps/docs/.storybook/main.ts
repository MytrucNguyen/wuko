import path from "node:path";
import { fileURLToPath } from "node:url";

import type { StorybookConfig } from "@storybook/nextjs-vite";

const here = path.dirname(fileURLToPath(import.meta.url));

const config: StorybookConfig = {
  stories: ["../stories/**/*.stories.@(ts|tsx)"],
  framework: {
    name: "@storybook/nextjs-vite",
    options: {},
  },
  addons: ["@storybook/addon-docs"],
  // Components import each other as "@/components/ui/<name>", which the docs
  // tsconfig maps to the registry folder. Vite needs the same mapping.
  async viteFinal(viteConfig) {
    const { mergeConfig } = await import("vite");
    return mergeConfig(viteConfig, {
      resolve: {
        alias: [
          {
            find: /^@\/components\/ui\//,
            replacement: `${path.resolve(here, "../registry/default/ui")}/`,
          },
        ],
      },
    });
  },
};

export default config;
