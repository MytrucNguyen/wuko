import { getRegistryItemUrl } from "./base-url";
import type { RegistrySource } from "./types";

export const REGISTRY_AUTHOR = "Wuko (https://github.com/MytrucNguyen/wuko)";

export const REGISTRY_NAME = "wuko";

export const REGISTRY_ITEMS: RegistrySource[] = [
  {
    name: "theme",
    type: "registry:theme",
    title: "Theme",
    description:
      "Wuko design tokens. Installs the --wuko-* CSS variables (dark on :root, light under [data-theme=\"light\"]) and the @theme inline bridge that exposes them as Tailwind v4 utilities.",
    author: REGISTRY_AUTHOR,
    // The tokens go through `css`, not `cssVars.light` / `cssVars.dark`: the
    // shadcn CLI writes those two keys to `:root` and `.dark`, which is the
    // reverse of Wuko's contract (dark by default, light via data-theme).
    // `cssVars.theme` is written to `@theme inline`.
    cssVars: {
      theme: {
        "color-wuko-bg": "var(--wuko-bg)",
        "color-wuko-card": "var(--wuko-card)",
        "color-wuko-border": "var(--wuko-border)",
        "color-wuko-heading": "var(--wuko-heading)",
        "color-wuko-text": "var(--wuko-text)",
        "color-wuko-text-muted": "var(--wuko-text-muted)",
        "color-wuko-accent": "var(--wuko-accent)",
        "color-wuko-accent-hover": "var(--wuko-accent-hover)",
        "color-wuko-accent-active": "var(--wuko-accent-active)",
        "color-wuko-danger": "var(--wuko-danger)",
        "color-wuko-danger-hover": "var(--wuko-danger-hover)",
        "color-wuko-danger-fg": "var(--wuko-danger-fg)",
        "color-wuko-success-fg": "var(--wuko-success-fg)",
        "color-wuko-warning-fg": "var(--wuko-warning-fg)",
        "color-wuko-gold": "var(--wuko-gold)",
      },
    },
    css: {
      ":root": {
        "--wuko-bg": "#0f172a",
        "--wuko-card": "#1e293b",
        "--wuko-border": "#334155",
        "--wuko-heading": "#e2e8f0",
        "--wuko-text": "#cbd5e1",
        "--wuko-text-muted": "#94a3b8",
        "--wuko-accent": "#5eead4",
        "--wuko-accent-hover": "#2dd4bf",
        "--wuko-accent-active": "#14b8a6",
        "--wuko-danger": "#e11d48",
        "--wuko-danger-hover": "#be123c",
        "--wuko-danger-fg": "#fb7185",
        "--wuko-success-fg": "#10b981",
        "--wuko-warning-fg": "#f59e0b",
        "--wuko-gold": "#d4a017",
        "color-scheme": "dark",
      },
      '[data-theme="light"]': {
        "--wuko-bg": "#f8fafc",
        "--wuko-card": "#ffffff",
        "--wuko-border": "#e2e8f0",
        "--wuko-heading": "#0f172a",
        "--wuko-text": "#475569",
        "--wuko-text-muted": "#64748b",
        "--wuko-accent": "#0f766e",
        "--wuko-accent-hover": "#0d9488",
        "--wuko-accent-active": "#134e4a",
        "--wuko-danger": "#dc2626",
        "--wuko-danger-hover": "#b91c1c",
        "--wuko-danger-fg": "#b91c1c",
        "--wuko-success-fg": "#047857",
        "--wuko-warning-fg": "#92400e",
        "--wuko-gold": "#d4a017",
        "color-scheme": "light",
      },
    },
  },
  {
    name: "base",
    type: "registry:base",
    title: "Base",
    description:
      "Wuko base styles. Applies --wuko-bg and --wuko-heading to the body so consumer apps inherit Wuko's foundation at first paint. Install after the theme item.",
    author: REGISTRY_AUTHOR,
    css: {
      "@layer base": {
        body: {
          "@apply bg-wuko-bg text-wuko-heading": {},
        },
      },
    },
  },
  {
    name: "placeholder",
    type: "registry:ui",
    title: "Placeholder",
    description:
      "Phase 3 plumbing test for the Wuko registry. Real primitives ship from Phase 5 onward.",
    author: REGISTRY_AUTHOR,
    files: [
      {
        diskPath: "registry/default/ui/placeholder.tsx",
        registryPath: "ui/placeholder.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "button",
    type: "registry:ui",
    title: "Button",
    description:
      "Triggers an action. Five style variants and three sizes, with loading and disabled states plus leading/trailing icon slots.",
    author: REGISTRY_AUTHOR,
    dependencies: [
      "@radix-ui/react-slot",
      "tailwind-merge",
      "class-variance-authority",
    ],
    files: [
      {
        diskPath: "registry/default/ui/button.tsx",
        registryPath: "ui/button.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "input",
    type: "registry:ui",
    title: "Input",
    description:
      "Single-line text field. Supports labels, hints, error states, leading/trailing icons, and any native input type. Three sizes, with disabled state and accessible label/error wiring.",
    author: REGISTRY_AUTHOR,
    dependencies: ["class-variance-authority"],
    files: [
      {
        diskPath: "registry/default/ui/input.tsx",
        registryPath: "ui/input.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "card",
    type: "registry:ui",
    title: "Card",
    description:
      "A surface container with padding, a border, and a subtle background. The base for most layout compositions. Forwards className and all native div attributes.",
    author: REGISTRY_AUTHOR,
    files: [
      {
        diskPath: "registry/default/ui/card.tsx",
        registryPath: "ui/card.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "modal",
    type: "registry:ui",
    title: "Modal",
    description:
      "An accessible dialog with focus trap, ESC-to-close, and overlay click handling. Built on Radix Dialog primitives. Controlled via open/onClose; supports title, optional description, footer slot, and children body.",
    author: REGISTRY_AUTHOR,
    dependencies: ["@radix-ui/react-dialog"],
    files: [
      {
        diskPath: "registry/default/ui/modal.tsx",
        registryPath: "ui/modal.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "badge",
    type: "registry:ui",
    title: "Badge",
    description:
      "Compact status indicator. Six variants (default, teal, success, warning, danger, outline) using the role-token color set with tinted backgrounds and matching foreground text.",
    author: REGISTRY_AUTHOR,
    files: [
      {
        diskPath: "registry/default/ui/badge.tsx",
        registryPath: "ui/badge.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "toggle",
    type: "registry:ui",
    title: "Toggle",
    description:
      "A two-state switch built on Radix Switch. Controlled via checked/onChange; supports sm and md sizes, optional inline label, and disabled state. For form-submitted boolean inputs, prefer Checkbox.",
    author: REGISTRY_AUTHOR,
    dependencies: ["@radix-ui/react-switch"],
    files: [
      {
        diskPath: "registry/default/ui/toggle.tsx",
        registryPath: "ui/toggle.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "tooltip",
    type: "registry:ui",
    title: "Tooltip",
    description:
      "A short, hover- or focus-revealed label built on Radix Tooltip. Uncontrolled: Radix manages open/close internally; consumers pass content (the body) and children (the trigger). Each Tooltip is self-contained with its own Provider, so no app-root wrap is needed.",
    author: REGISTRY_AUTHOR,
    dependencies: ["@radix-ui/react-tooltip"],
    files: [
      {
        diskPath: "registry/default/ui/tooltip.tsx",
        registryPath: "ui/tooltip.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "avatar",
    type: "registry:ui",
    title: "Avatar",
    description:
      "A user's photo, initials, or fallback character built on Radix Avatar: automatic image loading state with fallback during load and on error. Supports sm/md/lg sizes plus an optional status dot for online/away/offline presence.",
    author: REGISTRY_AUTHOR,
    dependencies: ["@radix-ui/react-avatar"],
    files: [
      {
        diskPath: "registry/default/ui/avatar.tsx",
        registryPath: "ui/avatar.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "alert",
    type: "registry:ui",
    title: "Alert",
    description:
      "An inline message block with info, success, warning, and danger variants. Each variant ships an icon, role-token color, and an ARIA role appropriate to the urgency (status for info/success, alert for warning/danger). Optional title and close button.",
    author: REGISTRY_AUTHOR,
    dependencies: ["lucide-react"],
    files: [
      {
        diskPath: "registry/default/ui/alert.tsx",
        registryPath: "ui/alert.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "tabs",
    type: "registry:ui",
    title: "Tabs",
    description:
      "A roving-focus tab list with full keyboard navigation (arrow keys, Home, End) and an animated active indicator. Built on Radix Tabs. Compound API: Tabs (Root), TabsList, TabsTrigger, TabsContent. Triggers support asChild for URL-driven tabs.",
    author: REGISTRY_AUTHOR,
    dependencies: ["@radix-ui/react-tabs"],
    files: [
      {
        diskPath: "registry/default/ui/tabs.tsx",
        registryPath: "ui/tabs.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "table",
    type: "registry:ui",
    title: "Table",
    description:
      "A responsive table with header, body, footer, row, cell, head, and caption sub-components. Built on native HTML table elements with consistent border, hover, and selection states. Combine with @tanstack/react-table for sorting, filtering, and pagination.",
    author: REGISTRY_AUTHOR,
    files: [
      {
        diskPath: "registry/default/ui/table.tsx",
        registryPath: "ui/table.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "data-table",
    type: "registry:ui",
    title: "DataTable",
    description:
      "A composable table with sorting, pagination, and selection built on TanStack Table. Wraps Table primitives and provides a typed columns API.",
    author: REGISTRY_AUTHOR,
    dependencies: ["@tanstack/react-table"],
    // Full URLs rather than "@wuko/..." names, so the item also resolves
    // when installed by URL without the @wuko namespace in components.json.
    registryDependencies: [
      getRegistryItemUrl("table"),
      getRegistryItemUrl("button"),
      getRegistryItemUrl("input"),
      getRegistryItemUrl("checkbox"),
      getRegistryItemUrl("dropdown-menu"),
    ],
    files: [
      {
        diskPath: "registry/default/ui/data-table.tsx",
        registryPath: "ui/data-table.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "dropdown-menu",
    type: "registry:ui",
    title: "DropdownMenu",
    description:
      "A menu that opens from a button trigger, with item, label, separator, and checkbox/radio sub-components. Built on Radix UI for full keyboard navigation and accessibility.",
    author: REGISTRY_AUTHOR,
    dependencies: ["@radix-ui/react-dropdown-menu"],
    files: [
      {
        diskPath: "registry/default/ui/dropdown-menu.tsx",
        registryPath: "ui/dropdown-menu.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "checkbox",
    type: "registry:ui",
    title: "Checkbox",
    description:
      "A checkbox with checked, unchecked, and indeterminate states. Built on Radix Checkbox for full keyboard support and accessibility.",
    author: REGISTRY_AUTHOR,
    dependencies: ["@radix-ui/react-checkbox"],
    files: [
      {
        diskPath: "registry/default/ui/checkbox.tsx",
        registryPath: "ui/checkbox.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "pagination",
    type: "registry:ui",
    title: "Pagination",
    description:
      "Page navigation with previous, next, page number, and ellipsis sub-components. A standalone primitive — pair with any list, grid, or data view that needs page-by-page browsing.",
    author: REGISTRY_AUTHOR,
    dependencies: ["lucide-react"],
    files: [
      {
        diskPath: "registry/default/ui/pagination.tsx",
        registryPath: "ui/pagination.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "skeleton",
    type: "registry:ui",
    title: "Skeleton",
    description:
      "A placeholder block with a subtle pulse animation. Use for loading states — set width and height via className.",
    author: REGISTRY_AUTHOR,
    files: [
      {
        diskPath: "registry/default/ui/skeleton.tsx",
        registryPath: "ui/skeleton.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "select",
    type: "registry:ui",
    title: "Select",
    description:
      "A dropdown menu of options triggered by a button. Built on Radix Select with full keyboard navigation, search-as-you-type, and an opinionated trigger style matching Input.",
    author: REGISTRY_AUTHOR,
    dependencies: ["@radix-ui/react-select"],
    files: [
      {
        diskPath: "registry/default/ui/select.tsx",
        registryPath: "ui/select.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
];

export function getRegistryItem(name: string): RegistrySource | undefined {
  return REGISTRY_ITEMS.find((item) => item.name === name);
}
