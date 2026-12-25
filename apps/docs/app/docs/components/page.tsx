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
    name: "Alert Dialog",
    slug: "alert-dialog",
    description:
      "A confirmation that must be answered before anything else. Use it for destructive or irreversible actions; for everything else use Dialog or Modal.",
  },
  {
    name: "Aspect Ratio",
    slug: "aspect-ratio",
    description:
      "Holds its content at a fixed width-to-height ratio, so images and embeds do not shift the page while they load.",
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
    name: "Button Group",
    slug: "button-group",
    description:
      "Joins adjacent buttons into one control: a split button, a pager, a small toolbar cluster.",
  },
  {
    name: "Calendar",
    slug: "calendar",
    description:
      "A month grid for picking a day, several days, or a range. Built on react-day-picker.",
  },
  {
    name: "Card",
    slug: "card",
    description:
      "A bordered surface for grouping related content. The neutral building block behind most composed UI in the kit.",
  },
  {
    name: "Carousel",
    slug: "carousel",
    description:
      "A swipeable row of slides with previous and next buttons. Built on Embla.",
  },
  {
    name: "Chart",
    slug: "chart",
    description:
      "Themed charts. Recharts draws the bars, lines and areas; ChartContainer sizes the chart, feeds it Wuko's colors, and gives it an accessible name, with a matching tooltip and legend.",
  },
  {
    name: "Checkbox",
    slug: "checkbox",
    description:
      "A control that toggles between checked, unchecked, and indeterminate states. Built on Radix Checkbox with aria-invalid support and full keyboard accessibility.",
  },
  {
    name: "Checkbox Cards",
    slug: "checkbox-cards",
    description:
      "Checkboxes where each option is a whole card. Use it when options need a title and a line of description, and any number can be picked.",
  },
  {
    name: "Code Block",
    slug: "code-block",
    description:
      "A code surface with a header label, a copy button, and optional collapse for long blocks. It is the block used throughout these docs, without the highlighter.",
  },
  {
    name: "Collapsible",
    slug: "collapsible",
    description:
      "One section that shows and hides. For a stack of sections where opening one closes the others, use Accordion.",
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
    name: "Context Menu",
    slug: "context-menu",
    description:
      "A menu opened by right-click or long-press on an area. Use it for shortcuts to actions that are also available somewhere visible.",
  },
  {
    name: "Data List",
    slug: "data-list",
    description:
      "Label and value pairs: an order summary, a profile, a block of metadata.",
  },
  {
    name: "Data Table",
    slug: "data-table",
    description:
      "An opinionated table with sorting, pagination, filtering, row selection, column visibility, and row actions. Built on @tanstack/react-table and Wuko's Table primitive.",
  },
  {
    name: "Date Picker",
    slug: "date-picker",
    description:
      "A single-date field: a trigger that opens a Calendar in a Popover. For a range or an always-visible grid, use Calendar directly.",
  },
  {
    name: "Date Range Picker",
    slug: "date-range-picker",
    description:
      "A start-and-end date field: a trigger that opens a two-month Calendar in a Popover. For a single date, use DatePicker.",
  },
  {
    name: "Dialog",
    slug: "dialog",
    description:
      "Composable dialog primitives. Modal is the quick one-prop-per-slot wrapper; use Dialog when you need a trigger, a custom header, or a form that owns the footer.",
  },
  {
    name: "Dropdown Menu",
    slug: "dropdown-menu",
    description:
      "A menu of actions or options triggered by a button. Supports items, labels, separators, shortcuts, checkbox/radio items, submenus, and a destructive variant. Built on Radix DropdownMenu.",
  },
  {
    name: "Empty State",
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
    name: "File Upload",
    slug: "file-upload",
    description:
      "A drop zone with a list of chosen files. It collects files; sending them is up to you.",
  },
  {
    name: "Hover Card",
    slug: "hover-card",
    description:
      "A preview that appears when a link is hovered or focused, for sighted pointer users.",
  },
  {
    name: "Input",
    slug: "input",
    description:
      "A labeled text field with hint and error states, three size variants, and a left-icon slot. Includes a built-in password reveal.",
  },
  {
    name: "Input Group",
    slug: "input-group",
    description:
      "Joins an input with text or icons on either side: a URL prefix, a currency, a unit.",
  },
  {
    name: "Input OTP",
    slug: "input-otp",
    description:
      "A one-time-code field with one box per character. It is a single input underneath, so paste and SMS autofill work.",
  },
  {
    name: "Kbd",
    slug: "kbd",
    description:
      "A keyboard key, for documenting shortcuts.",
  },
  {
    name: "Menubar",
    slug: "menubar",
    description:
      "A desktop-style menu bar, like File, Edit and View in an editor. For site navigation use NavigationMenu.",
  },
  {
    name: "Modal",
    slug: "modal",
    description:
      "A centered dialog for confirmations and short tasks. One prop per slot (title, description, footer), controlled via open and onClose. Built on the Dialog primitives.",
  },
  {
    name: "Native Select",
    slug: "native-select",
    description:
      "A styled native select. Prefer it on phones and in plain forms: it uses the platform picker and submits with no extra wiring.",
  },
  {
    name: "Navbar",
    slug: "navbar",
    description:
      "The bar across the top of an app: brand, primary links, and actions.",
  },
  {
    name: "Navigation Menu",
    slug: "navigation-menu",
    description:
      "Site navigation with optional dropdown panels for groups of links.",
  },
  {
    name: "Page Header",
    slug: "page-header",
    description:
      "The title block at the top of a page: title, description, and the page's main actions.",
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
    name: "Radio Cards",
    slug: "radio-cards",
    description:
      "A radio group where each option is a whole card. Use it when options need a title and a line of description, and exactly one can be picked.",
  },
  {
    name: "Radio Group",
    slug: "radio-group",
    description:
      "A set of options where exactly one can be chosen. Use it instead of Select when there are few options and seeing them all at once helps.",
  },
  {
    name: "Resizable",
    slug: "resizable",
    description:
      "Panels the user can resize by dragging the handle between them. Built on react-resizable-panels.",
  },
  {
    name: "Scroll Area",
    slug: "scroll-area",
    description:
      "A scroll container with a thin, themed scrollbar that looks the same on every platform.",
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
    name: "Sidebar",
    slug: "sidebar",
    description:
      "A vertical navigation column with titled groups of links.",
  },
  {
    name: "Skeleton",
    slug: "skeleton",
    description:
      "A placeholder block with a subtle pulse animation. Composes via className to match the shape of any loading content.",
  },
  {
    name: "Slider",
    slug: "slider",
    description:
      "Pick a number, or a range, by dragging along a track.",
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
    name: "Toggle Group",
    slug: "toggle-group",
    description:
      "A segmented control: a row of buttons where one, or several, are pressed.",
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
        prev={{ title: "Empty state", path: "/docs/examples/empty-state" }}
        next={{ title: "Accordion", path: "/docs/components/accordion" }}
      />
    </>
  );
}
