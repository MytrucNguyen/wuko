import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Button } from "@/registry/default/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/default/ui/popover";

export const metadata = {
  title: "Popover | Wuko",
};

const USAGE_SAMPLE = `import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Share</Button>
      </PopoverTrigger>
      <PopoverContent align="start">
        <div className="mb-1 text-sm font-semibold text-wuko-heading">
          Share this page
        </div>
        <p>Anyone with the link can view it.</p>
      </PopoverContent>
    </Popover>
  );
}`;

const PROPS_ROWS = [
  {
    name: "PopoverContent side",
    type: "\"top\" | \"right\" | \"bottom\" | \"left\"",
    default: "\"bottom\"",
    description: (
      <>
        Preferred side. Flips when there is no room.
      </>
    ),
  },
  {
    name: "PopoverContent align",
    type: "\"start\" | \"center\" | \"end\"",
    default: "\"center\"",
    description: (
      <>
        Alignment against the trigger.
      </>
    ),
  },
  {
    name: "PopoverContent sideOffset",
    type: "number",
    default: "6",
    description: (
      <>
        Gap between trigger and panel, in pixels.
      </>
    ),
  },
  {
    name: "Popover open / onOpenChange",
    type: "boolean / (open) => void",
    default: "—",
    description: (
      <>
        Control the popover.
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

export default function PopoverPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Popover
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A floating panel anchored to a trigger. Use it for filters, pickers,
          and small forms that should not take over the page.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="popover" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Share</Button>
          </PopoverTrigger>
          <PopoverContent align="start">
            <div className="mb-1 text-sm font-semibold text-wuko-heading">
              Share this page
            </div>
            <p>Anyone with the link can view it.</p>
          </PopoverContent>
        </Popover>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        <code>Popover</code> and <code>PopoverTrigger</code> are the Radix
        parts. <code>PopoverAnchor</code> and <code>PopoverClose</code> are
        exported too.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Focus moves into the panel on open and back to the trigger on close.
          Escape and an outside click close it.
        </li>
        <li>
          The trigger exposes <code>aria-expanded</code> and{" "}
          <code>aria-controls</code>.
        </li>
      </ul>

      <Pager
        prev={{ title: "Pagination", path: "/docs/components/pagination" }}
        next={{ title: "Progress", path: "/docs/components/progress" }}
      />
    </>
  );
}
