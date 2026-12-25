import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb";

export const metadata = {
  title: "Breadcrumb | Wuko",
};

const USAGE_SAMPLE = `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs">Docs</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`;

const PROPS_ROWS = [
  {
    name: "BreadcrumbLink asChild",
    type: "boolean",
    default: "false",
    description: (
      <>
        Render the child element (for example a router <code>Link</code>)
        instead of an <code>a</code>.
      </>
    ),
  },
  {
    name: "BreadcrumbSeparator children",
    type: "ReactNode",
    default: "chevron",
    description: (
      <>
        Replace the default chevron, for example with a slash.
      </>
    ),
  },
  {
    name: "Breadcrumb aria-label",
    type: "string",
    default: "\"Breadcrumb\"",
    description: (
      <>
        The landmark name announced by screen readers.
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

export default function BreadcrumbDocsPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Breadcrumb
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Shows where the current page sits in the hierarchy and gives a
          one-click way back up.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="breadcrumb" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/docs">Docs</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/docs/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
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
          Renders a <code>nav</code> landmark containing an ordered list, so
          the trail is announced with its length and order.
        </li>
        <li>
          <code>BreadcrumbPage</code> carries{" "}
          <code>{"aria-current=\"page\""}</code> and is not a link.
        </li>
        <li>
          Separators and the ellipsis are hidden from assistive tech.
        </li>
      </ul>

      <Pager
        prev={{ title: "Badge", path: "/docs/components/badge" }}
        next={{ title: "Button", path: "/docs/components/button" }}
      />
    </>
  );
}
