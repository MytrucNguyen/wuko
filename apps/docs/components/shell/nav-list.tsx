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
    title: "Components",
    path: "/docs/components",
    items: [
      { label: "Accordion", path: "/docs/components/accordion" },
      { label: "Alert", path: "/docs/components/alert" },
      { label: "Avatar", path: "/docs/components/avatar" },
      { label: "Badge", path: "/docs/components/badge" },
      { label: "Breadcrumb", path: "/docs/components/breadcrumb" },
      { label: "Button", path: "/docs/components/button" },
      { label: "Card", path: "/docs/components/card" },
      { label: "Checkbox", path: "/docs/components/checkbox" },
      { label: "CodeBlock", path: "/docs/components/code-block" },
      { label: "Combobox", path: "/docs/components/combobox" },
      { label: "Command", path: "/docs/components/command" },
      { label: "DataTable", path: "/docs/components/data-table" },
      { label: "Dialog", path: "/docs/components/dialog" },
      { label: "DropdownMenu", path: "/docs/components/dropdown-menu" },
      { label: "EmptyState", path: "/docs/components/empty-state" },
      { label: "Field", path: "/docs/components/field" },
      { label: "Input", path: "/docs/components/input" },
      { label: "Modal", path: "/docs/components/modal" },
      { label: "Pagination", path: "/docs/components/pagination" },
      { label: "Popover", path: "/docs/components/popover" },
      { label: "Progress", path: "/docs/components/progress" },
      { label: "RadioGroup", path: "/docs/components/radio-group" },
      { label: "Select", path: "/docs/components/select" },
      { label: "Separator", path: "/docs/components/separator" },
      { label: "Sheet", path: "/docs/components/sheet" },
      { label: "Skeleton", path: "/docs/components/skeleton" },
      { label: "Spinner", path: "/docs/components/spinner" },
      { label: "Table", path: "/docs/components/table" },
      { label: "Tabs", path: "/docs/components/tabs" },
      { label: "Textarea", path: "/docs/components/textarea" },
      { label: "Toast", path: "/docs/components/toast" },
      { label: "Toggle", path: "/docs/components/toggle" },
      { label: "Tooltip", path: "/docs/components/tooltip" },
    ],
  },
];

const COMING_SOON = ["Theming", "Form"];

interface NavListProps {
  onNavigate?: () => void;
}

export function NavList({ onNavigate }: NavListProps) {
  const pathname = usePathname();

  return (
    <nav className="space-y-7 px-4 py-6">
      {NAV.map((section) => (
        <div key={section.title}>
          {section.path ? (
            <Link
              href={section.path}
              data-active={pathname === section.path}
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
    </nav>
  );
}
