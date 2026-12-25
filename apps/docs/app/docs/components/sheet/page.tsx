import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Button } from "@/registry/default/ui/button";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/default/ui/sheet";

export const metadata = {
  title: "Sheet | Wuko",
};

const USAGE_SAMPLE = `import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open filters</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow down the results.</SheetDescription>
        </SheetHeader>
        <SheetBody>The body scrolls when it is taller than the screen.</SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button>Apply</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}`;

const PROPS_ROWS = [
  {
    name: "SheetContent side",
    type: "\"left\" | \"right\" | \"top\" | \"bottom\"",
    default: "\"right\"",
    description: (
      <>
        The edge it slides in from.
      </>
    ),
  },
  {
    name: "SheetContent showClose",
    type: "boolean",
    default: "true",
    description: (
      <>
        Render the top-right close button.
      </>
    ),
  },
  {
    name: "SheetContent closeLabel",
    type: "string",
    default: "\"Close\"",
    description: (
      <>
        Accessible name for the close button.
      </>
    ),
  },
  {
    name: "Sheet open / onOpenChange",
    type: "boolean / (open) => void",
    default: "—",
    description: (
      <>
        Control the sheet.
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

export default function SheetPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Sheet
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A panel that slides in from a screen edge. Use it for navigation,
          filters, and detail views that should keep the page visible behind
          them.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="sheet" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open filters</Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>Narrow down the results.</SheetDescription>
            </SheetHeader>
            <SheetBody>The body scrolls when it is taller than the screen.</SheetBody>
            <SheetFooter>
              <SheetClose asChild>
                <Button>Apply</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        <code>Sheet</code>, <code>SheetTrigger</code> and{" "}
        <code>SheetClose</code> are the Radix Dialog parts. The layout parts
        forward native <code>div</code> attributes.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Behaves as a modal dialog: focus is trapped, Escape and an overlay
          click close it, and focus returns to the trigger.
        </li>
        <li>
          Always render a <code>SheetTitle</code>; hide it with{" "}
          <code>sr-only</code> if the design has no visible title.
        </li>
      </ul>

      <Pager
        prev={{ title: "Separator", path: "/docs/components/separator" }}
        next={{ title: "Skeleton", path: "/docs/components/skeleton" }}
      />
    </>
  );
}
