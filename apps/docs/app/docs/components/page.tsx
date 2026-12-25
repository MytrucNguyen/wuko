import Link from "next/link";

import { Pager } from "@/components/docs/pager";

export const metadata = {
  title: "Components | Wuko",
};

const COMPONENTS = [
  {
    name: "Accordion",
    slug: "accordion",
    description:
      "Vertically stacked sections that expand and collapse. Use it for FAQs, settings groups, and anything a reader scans by heading before opening.",
  },
  {
    name: "Alert",
    slug: "alert",
    description:
      "Inline contextual messages for info, success, warning, and danger states. Supports an optional title and dismissible variants.",
  },
  {
    name: "Avatar",
    slug: "avatar",
    description:
      "Displays a user image with a typed fallback, three size variants, and an optional presence status dot.",
  },
  {
    name: "Badge",
    slug: "badge",
    description:
      "A small inline label for status, counts, or category tags. Six color treatments cover neutral through destructive.",
  },
  {
    name: "Breadcrumb",
    slug: "breadcrumb",
    description:
      "Shows where the current page sits in the hierarchy and gives a one-click way back up.",
  },
  {
    name: "Button",
    slug: "button",
    description:
      "Triggers an action. Five variants from primary to ghost cover the full hierarchy, with built-in loading, disabled, and icon slots.",
  },
  {
    name: "Card",
    slug: "card",
    description:
      "A bordered surface for grouping related content. The neutral building block behind most composed UI in the kit.",
  },
  {
    name: "Checkbox",
    slug: "checkbox",
    description:
      "A control that toggles between checked, unchecked, and indeterminate states. Built on Radix Checkbox with aria-invalid support and full keyboard accessibility.",
  },
  {
    name: "CodeBlock",
    slug: "code-block",
    description:
      "A code surface with a header label, a copy button, and optional collapse for long blocks. It is the block used throughout these docs, without the highlighter.",
  },
  {
    name: "Combobox",
    slug: "combobox",
    description:
      "A searchable select. Use it instead of Select when the list is long enough that people would rather type than scroll.",
  },
  {
    name: "Command",
    slug: "command",
    description:
      "A filterable list of commands with groups, shortcuts, and an empty state. Wrap it in CommandDialog for a command palette.",
  },
  {
    name: "DataTable",
    slug: "data-table",
    description:
      "An opinionated table with sorting, pagination, filtering, row selection, column visibility, and row actions. Built on @tanstack/react-table and Wuko's Table primitive.",
  },
  {
    name: "Dialog",
    slug: "dialog",
    description:
      "Composable dialog primitives. Modal is the quick one-prop-per-slot wrapper; use Dialog when you need a trigger, a custom header, or a form that owns the footer.",
  },
  {
    name: "DropdownMenu",
    slug: "dropdown-menu",
    description:
      "A menu of actions or options triggered by a button. Supports items, labels, separators, shortcuts, checkbox/radio items, submenus, and a destructive variant. Built on Radix DropdownMenu.",
  },
  {
    name: "EmptyState",
    slug: "empty-state",
    description:
      "What to show when a list, table, or search has nothing in it: say what is empty, why, and offer the one action that fixes it.",
  },
  {
    name: "Field",
    slug: "field",
    description:
      "Label, hint, and error wiring for any control. Input and Textarea have this built in; Field gives the same treatment to Select, Checkbox, Toggle, Combobox, and your own inputs.",
  },
  {
    name: "Input",
    slug: "input",
    description:
      "A labeled text field with hint and error states, three size variants, and a left-icon slot. Includes a built-in password reveal.",
  },
  {
    name: "Modal",
    slug: "modal",
    description:
      "A centered dialog for confirmations and short tasks. One prop per slot (title, description, footer), controlled via open and onClose. Built on the Dialog primitives.",
  },
  {
    name: "Pagination",
    slug: "pagination",
    description:
      "Page navigation with previous, next, page-number, and ellipsis sub-components. A standalone primitive for paginating any list, grid, or data view.",
  },
  {
    name: "Popover",
    slug: "popover",
    description:
      "A floating panel anchored to a trigger. Use it for filters, pickers, and small forms that should not take over the page.",
  },
  {
    name: "Progress",
    slug: "progress",
    description:
      "A horizontal bar showing how far along a task is.",
  },
  {
    name: "RadioGroup",
    slug: "radio-group",
    description:
      "A set of options where exactly one can be chosen. Use it instead of Select when there are few options and seeing them all at once helps.",
  },
  {
    name: "Select",
    slug: "select",
    description:
      "A dropdown menu of options triggered by a button. Built on Radix Select with keyboard navigation, search-as-you-type, and trigger styling that matches Input.",
  },
  {
    name: "Separator",
    slug: "separator",
    description:
      "A thin divider between sections or inline items.",
  },
  {
    name: "Sheet",
    slug: "sheet",
    description:
      "A panel that slides in from a screen edge. Use it for navigation, filters, and detail views that should keep the page visible behind them.",
  },
  {
    name: "Skeleton",
    slug: "skeleton",
    description:
      "A placeholder block with a subtle pulse animation. Composes via className to match the shape of any loading content.",
  },
  {
    name: "Spinner",
    slug: "spinner",
    description:
      "An indeterminate loading indicator. It takes the color of the text around it.",
  },
  {
    name: "Table",
    slug: "table",
    description:
      "A responsive table with header, body, footer, row, cell, head, and caption sub-components. Built on native HTML table elements with consistent border, hover, and selection states.",
  },
  {
    name: "Tabs",
    slug: "tabs",
    description:
      "Composable tab primitives: Root, List, Trigger, and Content. Supports controlled and uncontrolled usage with full keyboard navigation.",
  },
  {
    name: "Textarea",
    slug: "textarea",
    description:
      "A multi-line text field with the same label, hint, and error wiring as Input.",
  },
  {
    name: "Toast",
    slug: "toast",
    description:
      "Short, transient messages that confirm an action or report a failure. Render Toaster once, then call toast() from anywhere.",
  },
  {
    name: "Toggle",
    slug: "toggle",
    description:
      "A two-state on/off switch with an associated label, disabled state, and proper ARIA semantics.",
  },
  {
    name: "Tooltip",
    slug: "tooltip",
    description:
      "A small overlay that appears on hover or focus, anchored to its trigger. Includes side and alignment controls.",
  },
];

export default function ComponentsIndexPage() {
  return (
    <>
      <header className="mb-10">
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Components
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Browse the full set of Wuko components. Each one is themeable,
          accessible, and ships with full keyboard support.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {COMPONENTS.map(({ name, slug, description }) => (
          <Link
            key={slug}
            href={`/docs/components/${slug}`}
            className="group rounded-lg border border-wuko-border p-5 transition-colors hover:border-wuko-accent/50 hover:bg-wuko-card/40"
          >
            <div className="mb-1.5 text-base font-semibold text-wuko-heading group-hover:text-wuko-accent">
              {name}
            </div>
            <p className="text-[13.5px] leading-relaxed text-wuko-text-muted">
              {description}
            </p>
          </Link>
        ))}
      </div>

      <Pager
        prev={{ title: "Tooltip", path: "/docs/components/tooltip" }}
        next={{ title: "Accordion", path: "/docs/components/accordion" }}
      />
    </>
  );
}
