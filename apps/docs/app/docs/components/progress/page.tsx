import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Progress } from "@/registry/default/ui/progress";

export const metadata = {
  title: "Progress | Wuko",
};

const USAGE_SAMPLE = `import { Progress } from "@/components/ui/progress";

export function Example() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <Progress value={64} aria-label="Upload progress" />
      <Progress size="sm" value={30} aria-label="Storage used" />
      <Progress aria-label="Loading" />
    </div>
  );
}`;

const PROPS_ROWS = [
  {
    name: "value",
    type: "number | null",
    default: "—",
    description: (
      <>
        Current value. Omit, or pass <code>null</code>, for an indeterminate
        bar.
      </>
    ),
  },
  {
    name: "max",
    type: "number",
    default: "100",
    description: (
      <>
        The value that counts as complete.
      </>
    ),
  },
  {
    name: "size",
    type: "\"sm\" | \"md\"",
    default: "\"md\"",
    description: (
      <>
        Bar thickness.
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

export default function ProgressPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Progress
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A horizontal bar showing how far along a task is.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="progress" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <div className="w-full max-w-sm space-y-4">
          <Progress value={64} aria-label="Upload progress" />
          <Progress size="sm" value={30} aria-label="Storage used" />
          <Progress aria-label="Loading" />
        </div>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Also forwards Radix Progress root props.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Renders <code>{"role=\"progressbar\""}</code> with{" "}
          <code>aria-valuenow</code>, <code>aria-valuemin</code> and{" "}
          <code>aria-valuemax</code>.
        </li>
        <li>
          Give it a name with <code>aria-label</code> or{" "}
          <code>aria-labelledby</code>; a bare bar is announced without
          context.
        </li>
        <li>
          An indeterminate bar drops <code>aria-valuenow</code>, which screen
          readers report as busy.
        </li>
      </ul>

      <Pager
        prev={{ title: "Popover", path: "/docs/components/popover" }}
        next={{ title: "Radio Cards", path: "/docs/components/radio-cards" }}
      />
    </>
  );
}
