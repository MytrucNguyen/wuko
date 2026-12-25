import { Inbox } from "lucide-react";

import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Button } from "@/registry/default/ui/button";
import { EmptyState } from "@/registry/default/ui/empty-state";

export const metadata = {
  title: "Empty State | Wuko",
};

const USAGE_SAMPLE = `import { Inbox } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export function Example() {
  return (
    <EmptyState
      className="max-w-md"
      icon={<Inbox />}
      title="No projects yet"
      description="Projects you create will show up here."
    >
      <Button size="sm">New project</Button>
    </EmptyState>
  );
}`;

const PROPS_ROWS = [
  {
    name: "title",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        Required. What is empty.
      </>
    ),
  },
  {
    name: "description",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        Why, or what will appear here.
      </>
    ),
  },
  {
    name: "icon",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        Decorative icon above the title.
      </>
    ),
  },
  {
    name: "children",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        Actions, usually a single Button.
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

export default function EmptyStatePage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Empty State
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          What to show when a list, table, or search has nothing in it: say
          what is empty, why, and offer the one action that fixes it.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="empty-state" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <EmptyState
          className="max-w-md"
          icon={<Inbox />}
          title="No projects yet"
          description="Projects you create will show up here."
        >
          <Button size="sm">New project</Button>
        </EmptyState>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Also forwards native <code>div</code> attributes.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The icon is decorative and hidden from assistive tech.
        </li>
        <li>
          Inside a <code>DataTable</code>, pass it through the{" "}
          <code>emptyState</code> prop so it sits in a full-width cell.
        </li>
      </ul>

      <Pager
        prev={{ title: "Dropdown Menu", path: "/docs/components/dropdown-menu" }}
        next={{ title: "Field", path: "/docs/components/field" }}
      />
    </>
  );
}
