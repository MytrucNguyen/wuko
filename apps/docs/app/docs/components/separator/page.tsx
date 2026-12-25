import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Separator } from "@/registry/default/ui/separator";

export const metadata = {
  title: "Separator | Wuko",
};

const USAGE_SAMPLE = `import { Separator } from "@/components/ui/separator";

export function Example() {
  return (
    <div className="w-full max-w-sm text-sm text-wuko-text">
      <div className="font-semibold text-wuko-heading">Wuko</div>
      <p>Accessible React components.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
        <Separator orientation="vertical" />
        <span>Changelog</span>
      </div>
    </div>
  );
}`;

const PROPS_ROWS = [
  {
    name: "orientation",
    type: "\"horizontal\" | \"vertical\"",
    default: "\"horizontal\"",
    description: (
      <>
        Direction of the line. A vertical separator needs a parent with a
        height.
      </>
    ),
  },
  {
    name: "decorative",
    type: "boolean",
    default: "true",
    description: (
      <>
        When false, it is announced as a separator.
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

export default function SeparatorPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Separator
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A thin divider between sections or inline items.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="separator" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <div className="w-full max-w-sm text-sm text-wuko-text">
          <div className="font-semibold text-wuko-heading">Wuko</div>
          <p>Accessible React components.</p>
          <Separator className="my-4" />
          <div className="flex h-5 items-center gap-4">
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>Source</span>
            <Separator orientation="vertical" />
            <span>Changelog</span>
          </div>
        </div>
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
          Decorative by default, so screen readers skip it.
        </li>
        <li>
          Pass <code>{"decorative={false}"}</code> when it divides meaningful
          groups, for example in a toolbar.
        </li>
      </ul>

      <Pager
        prev={{ title: "Select", path: "/docs/components/select" }}
        next={{ title: "Sheet", path: "/docs/components/sheet" }}
      />
    </>
  );
}
