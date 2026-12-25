import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { ScrollArea } from "@/registry/default/ui/scroll-area";

export const metadata = {
  title: "Scroll Area | Wuko",
};

const USAGE_SAMPLE = `import { ScrollArea } from "@/components/ui/scroll-area";

export function Example() {
  return (
    <ScrollArea
      aria-label="Release notes"
      className="h-36 w-full max-w-xs rounded-lg border border-wuko-border"
    >
      <ul className="space-y-2 p-4 text-sm text-wuko-text">
        <li>0.9 added the app shell.</li>
        <li>0.8 added forms and overlays.</li>
        <li>0.7 fixed theme installation.</li>
        <li>0.6 added the data table.</li>
        <li>0.5 added tabs and tooltip.</li>
        <li>0.4 added modal and badge.</li>
        <li>0.3 added input and card.</li>
      </ul>
    </ScrollArea>
  );
}`;

const PROPS_ROWS = [
  {
    name: "className",
    type: "string",
    default: "—",
    description: (
      <>
        Give it a height or max-height; without one it will not scroll.
      </>
    ),
  },
  {
    name: "type",
    type: "\"auto\" | \"always\" | \"scroll\" | \"hover\"",
    default: "\"hover\"",
    description: (
      <>
        When the scrollbar is visible.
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

export default function ScrollAreaPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Scroll Area
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A scroll container with a thin, themed scrollbar that looks the same
          on every platform.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="scroll-area" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <ScrollArea
          aria-label="Release notes"
          className="h-36 w-full max-w-xs rounded-lg border border-wuko-border"
        >
          <ul className="space-y-2 p-4 text-sm text-wuko-text">
            <li>0.9 added the app shell.</li>
            <li>0.8 added forms and overlays.</li>
            <li>0.7 fixed theme installation.</li>
            <li>0.6 added the data table.</li>
            <li>0.5 added tabs and tooltip.</li>
            <li>0.4 added modal and badge.</li>
            <li>0.3 added input and card.</li>
          </ul>
        </ScrollArea>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Also forwards Radix ScrollArea root props. <code>ScrollBar</code> is
        exported for custom layouts.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The viewport is focusable, so keyboard users can scroll it with the
          arrow keys. Name it with <code>aria-label</code>.
        </li>
        <li>
          Scrolling stays native; only the scrollbar is custom.
        </li>
      </ul>

      <Pager
        prev={{ title: "Resizable", path: "/docs/components/resizable" }}
        next={{ title: "Select", path: "/docs/components/select" }}
      />
    </>
  );
}
