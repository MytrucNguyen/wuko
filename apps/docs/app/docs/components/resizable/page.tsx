import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/default/ui/resizable";

export const metadata = {
  title: "Resizable | Wuko",
};

const USAGE_SAMPLE = `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

export function Example() {
  return (
    <ResizablePanelGroup className="h-40 w-full max-w-md">
      <ResizablePanel defaultSize="40%" minSize="20%">
        <div className="flex h-full items-center justify-center text-sm text-wuko-text">
          Sidebar
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize sidebar" />
      <ResizablePanel minSize="30%">
        <div className="flex h-full items-center justify-center text-sm text-wuko-text">
          Content
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`;

const PROPS_ROWS = [
  {
    name: "ResizablePanelGroup orientation",
    type: "\"horizontal\" | \"vertical\"",
    default: "\"horizontal\"",
    description: (
      <>
        Direction the panels are laid out in.
      </>
    ),
  },
  {
    name: "ResizablePanel defaultSize / minSize / maxSize",
    type: "string | number",
    default: "—",
    description: (
      <>
        Sizes as a percentage string or pixels.
      </>
    ),
  },
  {
    name: "ResizableHandle withHandle",
    type: "boolean",
    default: "false",
    description: (
      <>
        Show a visible grip.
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

export default function ResizablePage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Resizable
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Panels the user can resize by dragging the handle between them.
          Built on react-resizable-panels.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="resizable" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <ResizablePanelGroup className="h-40 w-full max-w-md">
          <ResizablePanel defaultSize="40%" minSize="20%">
            <div className="flex h-full items-center justify-center text-sm text-wuko-text">
              Sidebar
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle aria-label="Resize sidebar" />
          <ResizablePanel minSize="30%">
            <div className="flex h-full items-center justify-center text-sm text-wuko-text">
              Content
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        The parts take the props of react-resizable-panels <code>Group</code>,{" "}
        <code>Panel</code> and <code>Separator</code>.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The handle is a focusable separator: arrow keys resize it.
        </li>
        <li>
          Give each handle an <code>aria-label</code> saying what it resizes.
        </li>
        <li>
          Set a <code>minSize</code> so a panel cannot be dragged to nothing
          and lost.
        </li>
      </ul>

      <Pager
        prev={{ title: "Radio Group", path: "/docs/components/radio-group" }}
        next={{ title: "Scroll Area", path: "/docs/components/scroll-area" }}
      />
    </>
  );
}
