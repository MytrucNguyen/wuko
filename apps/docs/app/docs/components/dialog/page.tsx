import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Button } from "@/registry/default/ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/default/ui/dialog";

export const metadata = {
  title: "Dialog | Wuko",
};

const USAGE_SAMPLE = `import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit profile</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Changes are visible to your team straight away.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          The body scrolls when the content is taller than the screen. The
          header and footer stay pinned.
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Save</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`;

const PROPS_ROWS = [
  {
    name: "Dialog open / onOpenChange",
    type: "boolean / (open) => void",
    default: "—",
    description: (
      <>
        Control the dialog. Omit both to let the trigger manage it.
      </>
    ),
  },
  {
    name: "DialogContent showClose",
    type: "boolean",
    default: "true",
    description: (
      <>
        Render the top-right close button.
      </>
    ),
  },
  {
    name: "DialogContent closeLabel",
    type: "string",
    default: "\"Close\"",
    description: (
      <>
        Accessible name for the close button.
      </>
    ),
  },
  {
    name: "DialogContent className",
    type: "string",
    default: "—",
    description: (
      <>
        Override width with a <code>max-w-*</code> utility.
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

export default function DialogPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Dialog
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Composable dialog primitives. <code>Modal</code> is the quick
          one-prop-per-slot wrapper; use <code>Dialog</code> when you need a
          trigger, a custom header, or a form that owns the footer.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="dialog" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Edit profile</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Changes are visible to your team straight away.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              The body scrolls when the content is taller than the screen. The
              header and footer stay pinned.
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>Save</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        <code>Dialog</code>, <code>DialogTrigger</code> and{" "}
        <code>DialogClose</code> are the Radix parts and take their props. The
        layout parts forward native <code>div</code> attributes.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Focus is trapped inside and returned to the trigger on close. Escape
          and an overlay click both close it.
        </li>
        <li>
          Always render a <code>DialogTitle</code>. If there is no{" "}
          <code>DialogDescription</code>, pass{" "}
          <code>{"aria-describedby={undefined}"}</code> to{" "}
          <code>DialogContent</code>.
        </li>
        <li>
          The panel keeps a gutter on small screens and never exceeds the
          viewport height.
        </li>
      </ul>

      <Pager
        prev={{ title: "Date Range Picker", path: "/docs/components/date-range-picker" }}
        next={{ title: "Dropdown Menu", path: "/docs/components/dropdown-menu" }}
      />
    </>
  );
}
