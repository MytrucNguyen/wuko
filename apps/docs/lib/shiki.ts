import "server-only";
import { codeToHtml } from "shiki";

export type SupportedLang = "tsx" | "ts" | "css" | "bash";

export async function highlight(code: string, lang: SupportedLang | string = "tsx") {
  return codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
    // The stock GitHub themes miss WCAG AA (4.5:1) for a few token colors on
    // Wuko's surfaces: keywords and properties in light, comments in dark.
    colorReplacements: {
      "github-light": { "#d73a49": "#b31d28", "#e36209": "#a04100" },
      "github-dark": { "#6a737d": "#8b949e" },
    },
  });
}
