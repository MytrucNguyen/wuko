import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Spinner } from "@/registry/default/ui/spinner";

export const metadata = {
  title: "Spinner | Wuko",
};

const USAGE_SAMPLE = `import { Spinner } from "@/components/ui/spinner";

export function Example() {
  return (
    <div className="flex items-center gap-6 text-wuko-accent">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
    </div>
  );
}`;

const PROPS_ROWS = [
  {
    name: "size",
    type: "\"sm\" | \"md\" | \"lg\"",
    default: "\"md\"",
    description: (
      <>
        14, 20 or 32 pixels.
      </>
    ),
  },
  {
    name: "label",
    type: "string",
    default: "\"Loading\"",
    description: (
      <>
        Announced to screen readers. Pass an empty string when visible text
        already says it.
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

export default function SpinnerPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Spinner
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          An indeterminate loading indicator. It takes the color of the text
          around it.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="spinner" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <div className="flex items-center gap-6 text-wuko-accent">
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" />
        </div>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Also forwards native <code>svg</code> attributes.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          With a label it renders <code>{"role=\"status\""}</code> and is
          announced. With an empty label it is hidden from assistive tech.
        </li>
        <li>
          Color comes from <code>currentColor</code>; set it with a text
          utility on the spinner or its parent.
        </li>
      </ul>

      <Pager
        prev={{ title: "Skeleton", path: "/docs/components/skeleton" }}
        next={{ title: "Table", path: "/docs/components/table" }}
      />
    </>
  );
}
