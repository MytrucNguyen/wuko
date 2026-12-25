import { Home, Settings, Users } from "lucide-react";

import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  Sidebar,
  SidebarLink,
  SidebarSection,
} from "@/registry/default/ui/sidebar";

export const metadata = {
  title: "Sidebar | Wuko",
};

const USAGE_SAMPLE = `import { Home, Settings, Users } from "lucide-react";

import { Sidebar, SidebarLink, SidebarSection } from "@/components/ui/sidebar";

export function Example() {
  return (
    <Sidebar className="h-64 rounded-lg border">
      <SidebarSection title="Workspace">
        <SidebarLink href="#" icon={<Home />} active>
          Overview
        </SidebarLink>
        <SidebarLink href="#" icon={<Users />}>
          Members
        </SidebarLink>
      </SidebarSection>
      <SidebarSection title="Account">
        <SidebarLink href="#" icon={<Settings />}>
          Settings
        </SidebarLink>
      </SidebarSection>
    </Sidebar>
  );
}`;

const PROPS_ROWS = [
  {
    name: "SidebarSection title",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        Small heading above the group.
      </>
    ),
  },
  {
    name: "SidebarLink active",
    type: "boolean",
    default: "false",
    description: (
      <>
        Marks the current page.
      </>
    ),
  },
  {
    name: "SidebarLink icon",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        Decorative icon before the label.
      </>
    ),
  },
  {
    name: "SidebarLink asChild",
    type: "boolean",
    default: "false",
    description: (
      <>
        Render the child element, for example a router <code>Link</code>.
      </>
    ),
  },
];

function ExampleSurface({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-center rounded-lg border border-wuko-border bg-wuko-card/40 p-12">
      {children}
    </div>
  );
}

export default function SidebarPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Sidebar
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A vertical navigation column with titled groups of links.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="sidebar" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Sidebar className="h-64 rounded-lg border">
          <SidebarSection title="Workspace">
            <SidebarLink href="#" icon={<Home />} active>
              Overview
            </SidebarLink>
            <SidebarLink href="#" icon={<Users />}>
              Members
            </SidebarLink>
          </SidebarSection>
          <SidebarSection title="Account">
            <SidebarLink href="#" icon={<Settings />}>
              Settings
            </SidebarLink>
          </SidebarSection>
        </Sidebar>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Every part forwards the native attributes of the element it renders.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Renders a <code>nav</code> landmark named Sidebar; change it with{" "}
          <code>aria-label</code>. Links are in lists, and the active one
          carries <code>{"aria-current=\"page\""}</code>.
        </li>
        <li>
          It is layout only. On small screens put the same sections inside a
          Sheet.
        </li>
      </ul>

      <Pager
        prev={{ title: "Sheet", path: "/docs/components/sheet" }}
        next={{ title: "Skeleton", path: "/docs/components/skeleton" }}
      />
    </>
  );
}
