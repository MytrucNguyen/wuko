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
      "Triggers an action. Six style variants, three text sizes and four icon-only sizes, with loading and disabled states and asChild for rendering as a link.",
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
    dependencies: ["tailwind-merge", "class-variance-authority"],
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
    dependencies: ["tailwind-merge"],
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
      "An accessible dialog with focus trap, ESC-to-close, and overlay click handling. A one-prop-per-slot wrapper over the Dialog primitives: controlled via open/onClose, with title, optional description, footer slot, and a scrolling children body.",
    author: REGISTRY_AUTHOR,
    registryDependencies: [getRegistryItemUrl("dialog")],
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
    dependencies: ["tailwind-merge"],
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
    dependencies: ["tailwind-merge", "@radix-ui/react-switch"],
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
    dependencies: ["tailwind-merge", "@radix-ui/react-tooltip"],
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
    dependencies: ["tailwind-merge", "@radix-ui/react-avatar"],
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
    dependencies: ["tailwind-merge", "lucide-react"],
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
    dependencies: ["tailwind-merge", "@radix-ui/react-tabs"],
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
    dependencies: ["tailwind-merge"],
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
    // Pinned to the major the component is written against: left unpinned,
    // fresh installs resolved to v9 while the code still targeted v8.
    dependencies: ["@tanstack/react-table@^9.3.8"],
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
    dependencies: ["tailwind-merge", "@radix-ui/react-dropdown-menu"],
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
    dependencies: ["tailwind-merge", "@radix-ui/react-checkbox"],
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
    dependencies: ["tailwind-merge", "lucide-react"],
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
    dependencies: ["tailwind-merge"],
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
    dependencies: ["tailwind-merge", "@radix-ui/react-select"],
    files: [
      {
        diskPath: "registry/default/ui/select.tsx",
        registryPath: "ui/select.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "accordion",
    type: "registry:ui",
    title: "Accordion",
    description:
      "Vertically stacked sections that expand and collapse. Built on Radix Accordion: single or multiple open items, full keyboard navigation, animated height.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "@radix-ui/react-accordion", "lucide-react", "tw-animate-css"],
    files: [
      {
        diskPath: "registry/default/ui/accordion.tsx",
        registryPath: "ui/accordion.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "breadcrumb",
    type: "registry:ui",
    title: "Breadcrumb",
    description:
      "Shows where the current page sits in the hierarchy. Compound API: Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis. Links support asChild for router links.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "@radix-ui/react-slot", "lucide-react"],
    files: [
      {
        diskPath: "registry/default/ui/breadcrumb.tsx",
        registryPath: "ui/breadcrumb.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "code-block",
    type: "registry:ui",
    title: "CodeBlock",
    description:
      "A code surface with a header label, copy button and optional collapse for long blocks. Renders plain text, or pre-highlighted HTML from your own highlighter.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "lucide-react"],
    files: [
      {
        diskPath: "registry/default/ui/code-block.tsx",
        registryPath: "ui/code-block.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "combobox",
    type: "registry:ui",
    title: "Combobox",
    description:
      "A searchable select: a trigger that opens a filterable option list. Controlled via value/onValueChange. Composes Popover and Command.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "lucide-react"],
    registryDependencies: [
      getRegistryItemUrl("popover"),
      getRegistryItemUrl("command"),
    ],
    files: [
      {
        diskPath: "registry/default/ui/combobox.tsx",
        registryPath: "ui/combobox.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "command",
    type: "registry:ui",
    title: "Command",
    description:
      "A filterable command list with groups, shortcuts and an empty state, plus CommandDialog for a command palette. Built on cmdk.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "cmdk", "@radix-ui/react-dialog", "lucide-react", "tw-animate-css"],
    files: [
      {
        diskPath: "registry/default/ui/command.tsx",
        registryPath: "ui/command.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "dialog",
    type: "registry:ui",
    title: "Dialog",
    description:
      "Composable dialog primitives: Dialog, DialogTrigger, DialogContent, DialogHeader, DialogBody, DialogFooter, DialogTitle, DialogDescription, DialogClose. Built on Radix Dialog; the body scrolls and the panel keeps a gutter on small screens.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "@radix-ui/react-dialog", "tw-animate-css"],
    files: [
      {
        diskPath: "registry/default/ui/dialog.tsx",
        registryPath: "ui/dialog.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "empty-state",
    type: "registry:ui",
    title: "EmptyState",
    description:
      "A placeholder for lists, tables and searches with nothing in them: optional icon, title, description and an action slot.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge"],
    files: [
      {
        diskPath: "registry/default/ui/empty-state.tsx",
        registryPath: "ui/empty-state.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "field",
    type: "registry:ui",
    title: "Field",
    description:
      "Label, hint and error wiring for any control. Field owns the ids; FieldLabel, FieldControl, FieldHint and FieldError connect a Select, Checkbox, Toggle or custom input the way Input does internally. Also exports a standalone Label.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "@radix-ui/react-label", "@radix-ui/react-slot"],
    files: [
      {
        diskPath: "registry/default/ui/field.tsx",
        registryPath: "ui/field.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "popover",
    type: "registry:ui",
    title: "Popover",
    description:
      "A floating panel anchored to a trigger, for filters, pickers and small forms. Built on Radix Popover with focus management and collision handling.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "@radix-ui/react-popover", "tw-animate-css"],
    files: [
      {
        diskPath: "registry/default/ui/popover.tsx",
        registryPath: "ui/popover.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "progress",
    type: "registry:ui",
    title: "Progress",
    description:
      "A horizontal progress bar. Pass value for determinate progress, or omit it for an indeterminate state. Built on Radix Progress.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "@radix-ui/react-progress"],
    files: [
      {
        diskPath: "registry/default/ui/progress.tsx",
        registryPath: "ui/progress.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "radio-group",
    type: "registry:ui",
    title: "RadioGroup",
    description:
      "A set of mutually exclusive options. Built on Radix RadioGroup with roving focus and arrow-key navigation; vertical or horizontal.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "@radix-ui/react-radio-group"],
    files: [
      {
        diskPath: "registry/default/ui/radio-group.tsx",
        registryPath: "ui/radio-group.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "separator",
    type: "registry:ui",
    title: "Separator",
    description:
      "A horizontal or vertical divider. Decorative by default; pass decorative={false} when it separates meaningful groups.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "@radix-ui/react-separator"],
    files: [
      {
        diskPath: "registry/default/ui/separator.tsx",
        registryPath: "ui/separator.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "sheet",
    type: "registry:ui",
    title: "Sheet",
    description:
      "A panel that slides in from any screen edge, for navigation, filters and detail views. Built on Radix Dialog with the same focus trap and dismissal behaviour.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge", "@radix-ui/react-dialog", "tw-animate-css"],
    files: [
      {
        diskPath: "registry/default/ui/sheet.tsx",
        registryPath: "ui/sheet.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "spinner",
    type: "registry:ui",
    title: "Spinner",
    description:
      "An indeterminate loading indicator in three sizes. Inherits its color from the surrounding text and announces itself to screen readers.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge"],
    files: [
      {
        diskPath: "registry/default/ui/spinner.tsx",
        registryPath: "ui/spinner.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "textarea",
    type: "registry:ui",
    title: "Textarea",
    description:
      "Multi-line text field with the same label, hint and error wiring as Input.",
    author: REGISTRY_AUTHOR,
    dependencies: ["tailwind-merge"],
    files: [
      {
        diskPath: "registry/default/ui/textarea.tsx",
        registryPath: "ui/textarea.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
  {
    name: "toast",
    type: "registry:ui",
    title: "Toast",
    description:
      "Transient notifications. Render Toaster once, then call toast() from anywhere. Built on Sonner and themed with Wuko's role tokens.",
    author: REGISTRY_AUTHOR,
    dependencies: ["sonner"],
    files: [
      {
        diskPath: "registry/default/ui/toast.tsx",
        registryPath: "ui/toast.tsx",
        type: "registry:ui",
        target: "",
      },
    ],
  },
];

export function getRegistryItem(name: string): RegistrySource | undefined {
  return REGISTRY_ITEMS.find((item) => item.name === name);
}
