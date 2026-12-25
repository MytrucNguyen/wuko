import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@/registry/default/ui/data-list";

export const metadata = {
  title: "Data List | Wuko",
};

const USAGE_SAMPLE = `import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@/components/ui/data-list";

export function Example() {
  return (
    <DataList className="w-full max-w-sm">
      <DataListItem>
        <DataListLabel>Status</DataListLabel>
        <DataListValue>Active</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Plan</DataListLabel>
        <DataListValue>Team, billed yearly</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Renews</DataListLabel>
        <DataListValue>12 March 2027</DataListValue>
      </DataListItem>
    </DataList>
  );
}`;

const PROPS_ROWS = [
  {
    name: "DataList className",
    type: "string",
    default: "—",
    description: (
      <>
        Change the columns, for example <code>grid-cols-1</code> to stack
        labels above values.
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

export default function DataListPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Data List
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Label and value pairs: an order summary, a profile, a block of
          metadata.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="data-list" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <DataList className="w-full max-w-sm">
          <DataListItem>
            <DataListLabel>Status</DataListLabel>
            <DataListValue>Active</DataListValue>
          </DataListItem>
          <DataListItem>
            <DataListLabel>Plan</DataListLabel>
            <DataListValue>Team, billed yearly</DataListValue>
          </DataListItem>
          <DataListItem>
            <DataListLabel>Renews</DataListLabel>
            <DataListValue>12 March 2027</DataListValue>
          </DataListItem>
        </DataList>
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
          Renders a real <code>dl</code> with <code>dt</code> and{" "}
          <code>dd</code>, so each value is announced with its label.
        </li>
      </ul>

      <Pager
        prev={{ title: "Context Menu", path: "/docs/components/context-menu" }}
        next={{ title: "Data Table", path: "/docs/components/data-table" }}
      />
    </>
  );
}
