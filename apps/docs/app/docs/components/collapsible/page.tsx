import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Button } from "@/registry/default/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible";

export const metadata = {
  title: "Collapsible | Wuko",
};

const USAGE_SAMPLE = `import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export function Example() {
  return (
    <Collapsible className="w-full max-w-sm">
      <CollapsibleTrigger asChild>
        <Button variant="outline" size="sm">
          Show advanced options
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p className="pt-3 text-sm text-wuko-text">
          Advanced options appear here and are removed from the page when closed.
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
}`;

const PROPS_ROWS = [
  {
    name: "open / onOpenChange",
    type: "boolean / (open) => void",
    default: "—",
    description: (
      <>
        Control the open state.
      </>
    ),
  },
  {
    name: "defaultOpen",
    type: "boolean",
    default: "false",
    description: (
      <>
        Initial state when uncontrolled.
      </>
    ),
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description: (
      <>
        Prevents toggling.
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

export default function CollapsiblePage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Collapsible
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          One section that shows and hides. For a stack of sections where
          opening one closes the others, use Accordion.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="collapsible" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Collapsible className="w-full max-w-sm">
          <CollapsibleTrigger asChild>
            <Button variant="outline" size="sm">
              Show advanced options
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <p className="pt-3 text-sm text-wuko-text">
              Advanced options appear here and are removed from the page when closed.
            </p>
          </CollapsibleContent>
        </Collapsible>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        The parts are Radix Collapsible parts and take their props.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The trigger is a button with <code>aria-expanded</code> and{" "}
          <code>aria-controls</code>.
        </li>
        <li>
          Closed content is removed from the accessibility tree, not just
          hidden visually.
        </li>
      </ul>

      <Pager
        prev={{ title: "Code Block", path: "/docs/components/code-block" }}
        next={{ title: "Combobox", path: "/docs/components/combobox" }}
      />
    </>
  );
}
