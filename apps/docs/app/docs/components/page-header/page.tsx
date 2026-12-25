import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Button } from "@/registry/default/ui/button";
import { PageHeader } from "@/registry/default/ui/page-header";

export const metadata = {
  title: "Page Header | Wuko",
};

const USAGE_SAMPLE = `import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";

export function Example() {
  return (
    <PageHeader
      className="w-full"
      as="h2"
      title="Projects"
      description="Everything your team is working on."
      actions={<Button size="sm">New project</Button>}
    />
  );
}`;

const PROPS_ROWS = [
  {
    name: "title",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        Required. The page title.
      </>
    ),
  },
  {
    name: "description",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        One or two lines under the title.
      </>
    ),
  },
  {
    name: "eyebrow",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        Shown above the title, usually a Breadcrumb.
      </>
    ),
  },
  {
    name: "actions",
    type: "ReactNode",
    default: "—",
    description: (
      <>
        Right-aligned actions. They drop below the text on small screens.
      </>
    ),
  },
  {
    name: "as",
    type: "\"h1\" | \"h2\"",
    default: "\"h1\"",
    description: (
      <>
        Heading level of the title.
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

export default function PageHeaderPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Page Header
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          The title block at the top of a page: title, description, and the
          page&apos;s main actions.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="page-header" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <PageHeader
          className="w-full"
          as="h2"
          title="Projects"
          description="Everything your team is working on."
          actions={<Button size="sm">New project</Button>}
        />
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Also forwards native <code>header</code> attributes.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Renders a <code>header</code> with a real heading. Use{" "}
          <code>h1</code> once per page.
        </li>
      </ul>

      <Pager
        prev={{ title: "Navigation Menu", path: "/docs/components/navigation-menu" }}
        next={{ title: "Pagination", path: "/docs/components/pagination" }}
      />
    </>
  );
}
