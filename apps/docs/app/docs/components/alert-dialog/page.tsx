import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/default/ui/alert-dialog";
import { Button } from "@/registry/default/ui/button";

export const metadata = {
  title: "Alert Dialog | Wuko",
};

const USAGE_SAMPLE = `import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="danger">Delete project</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes the project and all of its data. It cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="ghost">Cancel</Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button variant="danger">Delete</Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`;

const PROPS_ROWS = [
  {
    name: "AlertDialog open / onOpenChange",
    type: "boolean / (open) => void",
    default: "—",
    description: (
      <>
        Control the dialog. Omit both to let the trigger manage it.
      </>
    ),
  },
  {
    name: "AlertDialogContent className",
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

export default function AlertDialogPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Alert Dialog
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A confirmation that must be answered before anything else. Use it
          for destructive or irreversible actions; for everything else use
          Dialog or Modal.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="alert-dialog" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="danger">Delete project</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this project?</AlertDialogTitle>
              <AlertDialogDescription>
                This removes the project and all of its data. It cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel asChild>
                <Button variant="ghost">Cancel</Button>
              </AlertDialogCancel>
              <AlertDialogAction asChild>
                <Button variant="danger">Delete</Button>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        The parts are Radix AlertDialog parts and take their props. Wrap a
        Button in <code>AlertDialogAction</code> and{" "}
        <code>AlertDialogCancel</code> with <code>asChild</code>.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Renders <code>{"role=\"alertdialog\""}</code>. Focus starts on
          Cancel, and an outside click does not close it, so the action cannot
          be confirmed by accident.
        </li>
        <li>
          Escape cancels. Always include both a title and a description that
          says what will happen.
        </li>
      </ul>

      <Pager
        prev={{ title: "Alert", path: "/docs/components/alert" }}
        next={{ title: "Aspect Ratio", path: "/docs/components/aspect-ratio" }}
      />
    </>
  );
}
