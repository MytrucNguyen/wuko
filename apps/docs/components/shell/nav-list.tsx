"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  {
    title: "Getting Started",
    items: [
      { label: "Installation", path: "/docs/installation" },
      { label: "Quick Start", path: "/docs/quick-start" },
    ],
  },
  {
    title: "Foundations",
    items: [
      { label: "Brand", path: "/docs/brand" },
      { label: "Theming", path: "/docs/guides/theming" },
      { label: "Spacing and layout", path: "/docs/guides/spacing" },
      { label: "Accessibility", path: "/docs/guides/accessibility" },
      { label: "Choosing a component", path: "/docs/guides/choosing" },
    ],
  },
  {
    title: "Examples",
    items: [
      { label: "Sign in", path: "/docs/examples/sign-in" },
      { label: "Settings", path: "/docs/examples/settings" },
      { label: "Dashboard", path: "/docs/examples/dashboard" },
      { label: "Empty state", path: "/docs/examples/empty-state" },
    ],
  },
  {
    title: "Components",
    path: "/docs/components",
    items: [
      { label: "Accordion", path: "/docs/components/accordion" },
      { label: "Alert", path: "/docs/components/alert" },
      { label: "Alert Dialog", path: "/docs/components/alert-dialog" },
      { label: "Aspect Ratio", path: "/docs/components/aspect-ratio" },
      { label: "Avatar", path: "/docs/components/avatar" },
      { label: "Badge", path: "/docs/components/badge" },
      { label: "Breadcrumb", path: "/docs/components/breadcrumb" },
      { label: "Button", path: "/docs/components/button" },
      { label: "Button Group", path: "/docs/components/button-group" },
      { label: "Calendar", path: "/docs/components/calendar" },
      { label: "Card", path: "/docs/components/card" },
      { label: "Carousel", path: "/docs/components/carousel" },
      { label: "Chart", path: "/docs/components/chart" },
      { label: "Checkbox", path: "/docs/components/checkbox" },
      { label: "Checkbox Cards", path: "/docs/components/checkbox-cards" },
      { label: "Code Block", path: "/docs/components/code-block" },
      { label: "Collapsible", path: "/docs/components/collapsible" },
      { label: "Combobox", path: "/docs/components/combobox" },
      { label: "Command", path: "/docs/components/command" },
      { label: "Context Menu", path: "/docs/components/context-menu" },
      { label: "Data List", path: "/docs/components/data-list" },
      { label: "Data Table", path: "/docs/components/data-table" },
      { label: "Date Picker", path: "/docs/components/date-picker" },
      { label: "Date Range Picker", path: "/docs/components/date-range-picker" },
      { label: "Dialog", path: "/docs/components/dialog" },
      { label: "Dropdown Menu", path: "/docs/components/dropdown-menu" },
      { label: "Empty State", path: "/docs/components/empty-state" },
      { label: "Field", path: "/docs/components/field" },
      { label: "File Upload", path: "/docs/components/file-upload" },
      { label: "Hover Card", path: "/docs/components/hover-card" },
      { label: "Input", path: "/docs/components/input" },
      { label: "Input Group", path: "/docs/components/input-group" },
      { label: "Input OTP", path: "/docs/components/input-otp" },
      { label: "Kbd", path: "/docs/components/kbd" },
      { label: "Menubar", path: "/docs/components/menubar" },
      { label: "Modal", path: "/docs/components/modal" },
      { label: "Native Select", path: "/docs/components/native-select" },
      { label: "Navbar", path: "/docs/components/navbar" },
      { label: "Navigation Menu", path: "/docs/components/navigation-menu" },
      { label: "Page Header", path: "/docs/components/page-header" },
      { label: "Pagination", path: "/docs/components/pagination" },
      { label: "Popover", path: "/docs/components/popover" },
      { label: "Progress", path: "/docs/components/progress" },
      { label: "Radio Cards", path: "/docs/components/radio-cards" },
      { label: "Radio Group", path: "/docs/components/radio-group" },
      { label: "Resizable", path: "/docs/components/resizable" },
      { label: "Scroll Area", path: "/docs/components/scroll-area" },
      { label: "Select", path: "/docs/components/select" },
      { label: "Separator", path: "/docs/components/separator" },
      { label: "Sheet", path: "/docs/components/sheet" },
      { label: "Sidebar", path: "/docs/components/sidebar" },
      { label: "Skeleton", path: "/docs/components/skeleton" },
      { label: "Slider", path: "/docs/components/slider" },
      { label: "Spinner", path: "/docs/components/spinner" },
      { label: "Table", path: "/docs/components/table" },
      { label: "Tabs", path: "/docs/components/tabs" },
      { label: "Textarea", path: "/docs/components/textarea" },
      { label: "Toast", path: "/docs/components/toast" },
      { label: "Toggle", path: "/docs/components/toggle" },
      { label: "Toggle Group", path: "/docs/components/toggle-group" },
      { label: "Tooltip", path: "/docs/components/tooltip" },
    ],
  },
];

const COMING_SOON: string[] = [];

interface NavListProps {
  /** Accessible name. The sidebar and the drawer each render this nav. */
  label: string;
  onNavigate?: () => void;
}

export function NavList({ label, onNavigate }: NavListProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="space-y-7 px-4 py-6">
      {NAV.map((section) => (
        <div key={section.title}>
          {section.path ? (
            <Link
              href={section.path}
              data-active={pathname === section.path}
              aria-current={pathname === section.path ? "page" : undefined}
              onClick={onNavigate}
              className="nav-link mb-2 block rounded-md px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted transition-colors hover:text-wuko-heading"
            >
              {section.title}
            </Link>
          ) : (
            <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
              {section.title}
            </div>
          )}
          <ul>
            {section.items.map((it) => (
              <li key={it.path}>
                <Link
                  href={it.path}
                  data-active={pathname === it.path}
                  aria-current={pathname === it.path ? "page" : undefined}
                  onClick={onNavigate}
                  className="nav-link block rounded-md px-3 py-1.5 text-[13.5px] text-wuko-text transition-colors hover:text-wuko-heading"
                >
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {COMING_SOON.length > 0 && (
        <div className="mt-8 border-t border-wuko-border px-3 pt-6">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
            More
          </div>
          <ul className="space-y-1.5 text-[13.5px] text-wuko-text-muted">
            {COMING_SOON.map((label) => (
              <li key={label} className="inline-flex w-full items-center gap-1.5">
                <span>{label}</span>
                <span className="rounded border border-wuko-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-wuko-text-muted">
                  soon
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
