import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";

import { ToastExample } from "./toast-example";

export const metadata = {
  title: "Toast | Wuko",
};

const USAGE_SAMPLE = `// app/layout.tsx: render it once
import { Toaster } from "@/components/ui/toast";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}

// anywhere in a client component
import { toast } from "@/components/ui/toast";

toast.success("Changes saved");
toast.error("Could not save", { description: "Try again." });`;

const PROPS_ROWS = [
  {
    name: "position",
    type: "string",
    default: "\"bottom-right\"",
    description: (
      <>
        Where toasts stack, for example <code>top-center</code>.
      </>
    ),
  },
  {
    name: "duration",
    type: "number",
    default: "4000",
    description: (
      <>
        Milliseconds before a toast dismisses itself.
      </>
    ),
  },
  {
    name: "closeButton",
    type: "boolean",
    default: "false",
    description: (
      <>
        Show a close button on each toast.
      </>
    ),
  },
  {
    name: "richColors",
    type: "boolean",
    default: "false",
    description: (
      <>
        Sonner&apos;s tinted success and error surfaces instead of the neutral
        card.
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

export default function ToastPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Toast
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Short, transient messages that confirm an action or report a
          failure. Render <code>Toaster</code> once, then call{" "}
          <code>toast()</code> from anywhere.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="toast" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <ToastExample />
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        <code>Toaster</code> forwards every Sonner <code>Toaster</code> prop.{" "}
        <code>toast</code> is Sonner&apos;s function, including{" "}
        <code>toast.success</code>, <code>toast.error</code>,{" "}
        <code>toast.warning</code>, <code>toast.info</code> and{" "}
        <code>toast.promise</code>.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Toasts are announced through a live region without moving focus.
        </li>
        <li>
          Do not put the only copy of critical information in a toast; it
          disappears. Use Alert for anything that must stay on screen.
        </li>
        <li>
          Hovering or focusing a toast pauses its timer.
        </li>
      </ul>

      <Pager
        prev={{ title: "Textarea", path: "/docs/components/textarea" }}
        next={{ title: "Toggle", path: "/docs/components/toggle" }}
      />
    </>
  );
}
