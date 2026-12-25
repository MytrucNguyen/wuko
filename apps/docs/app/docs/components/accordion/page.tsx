import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/default/ui/accordion";

export const metadata = {
  title: "Accordion | Wuko",
};

const USAGE_SAMPLE = `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Example() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="install">
        <AccordionTrigger>How do I install Wuko?</AccordionTrigger>
        <AccordionContent>
          Through the shadcn CLI. Components land in your codebase as source.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="theme">
        <AccordionTrigger>Can I change the colors?</AccordionTrigger>
        <AccordionContent>
          Yes. Override the role tokens and every component follows.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="license">
        <AccordionTrigger>What is the license?</AccordionTrigger>
        <AccordionContent>MIT.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`;

const PROPS_ROWS = [
  {
    name: "type",
    type: "\"single\" | \"multiple\"",
    default: "—",
    description: (
      <>
        Required. Whether one or several items can be open at once.
      </>
    ),
  },
  {
    name: "collapsible",
    type: "boolean",
    default: "false",
    description: (
      <>
        With <code>{"type=\"single\""}</code>, lets the open item be closed
        again.
      </>
    ),
  },
  {
    name: "value / defaultValue",
    type: "string | string[]",
    default: "—",
    description: (
      <>
        Controlled or initial open item(s).
      </>
    ),
  },
  {
    name: "onValueChange",
    type: "(value) => void",
    default: "—",
    description: (
      <>
        Called when the open item(s) change.
      </>
    ),
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description: (
      <>
        On the root or on a single <code>AccordionItem</code>.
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

export default function AccordionPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Accordion
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Vertically stacked sections that expand and collapse. Use it for
          FAQs, settings groups, and anything a reader scans by heading before
          opening.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="accordion" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Accordion type="single" collapsible className="w-full max-w-md">
          <AccordionItem value="install">
            <AccordionTrigger>How do I install Wuko?</AccordionTrigger>
            <AccordionContent>
              Through the shadcn CLI. Components land in your codebase as source.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="theme">
            <AccordionTrigger>Can I change the colors?</AccordionTrigger>
            <AccordionContent>
              Yes. Override the role tokens and every component follows.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="license">
            <AccordionTrigger>What is the license?</AccordionTrigger>
            <AccordionContent>MIT.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        <code>Accordion</code> forwards every Radix Accordion root prop. The
        other parts forward their Radix props and <code>className</code>.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Each trigger is a real <code>button</code> inside a heading, with{" "}
          <code>aria-expanded</code> and <code>aria-controls</code> managed by
          Radix.
        </li>
        <li>
          Arrow keys move between triggers; Home and End jump to the first and
          last.
        </li>
        <li>
          The height animation comes from <code>tw-animate-css</code> and is
          skipped under <code>prefers-reduced-motion</code> if you add the{" "}
          <code>motion-reduce:animate-none</code> utility.
        </li>
      </ul>

      <Pager
        prev={{ title: "Quick Start", path: "/docs/quick-start" }}
        next={{ title: "Alert", path: "/docs/components/alert" }}
      />
    </>
  );
}
