import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Textarea } from "@/registry/default/ui/textarea";

export const metadata = {
  title: "Textarea | Wuko",
};

const USAGE_SAMPLE = `import { Textarea } from "@/components/ui/textarea";

export function Example() {
  return (
    <Textarea
      className="max-w-sm"
      label="Bio"
      placeholder="A sentence or two about you"
      hint="Shown on your public profile."
    />
  );
}`;

const ERROR_SAMPLE = `<Textarea
  className="max-w-sm"
  label="Bio"
  defaultValue="Hi"
  error="Write at least 20 characters."
/>`;

const PROPS_ROWS = [
  {
    name: "label",
    type: "string",
    default: "—",
    description: (
      <>
        Visible label, linked to the field.
      </>
    ),
  },
  {
    name: "hint",
    type: "string",
    default: "—",
    description: (
      <>
        Supporting text below the field.
      </>
    ),
  },
  {
    name: "error",
    type: "string",
    default: "—",
    description: (
      <>
        Error text. Sets <code>aria-invalid</code> and replaces the hint.
      </>
    ),
  },
  {
    name: "rows",
    type: "number",
    default: "4",
    description: (
      <>
        Initial height in lines.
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

export default function TextareaPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Textarea
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A multi-line text field with the same label, hint, and error wiring
          as Input.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="textarea" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Textarea
          className="max-w-sm"
          label="Bio"
          placeholder="A sentence or two about you"
          hint="Shown on your public profile."
        />
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="error">Error</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Pass <code>error</code> to mark the field invalid. It replaces the
        hint.
      </p>
      <ExampleSurface>
        <Textarea
          className="max-w-sm"
          label="Bio"
          defaultValue="Hi"
          error="Write at least 20 characters."
        />
      </ExampleSurface>
      <CodeBlock lang="tsx" code={ERROR_SAMPLE} />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Also forwards native <code>textarea</code> attributes.{" "}
        <code>className</code> lands on the wrapper, as it does on Input.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The label is linked with <code>htmlFor</code>; hint and error are
          linked with <code>aria-describedby</code>.
        </li>
        <li>
          Without a <code>label</code>, give it a name with{" "}
          <code>aria-label</code>.
        </li>
      </ul>

      <Pager
        prev={{ title: "Tabs", path: "/docs/components/tabs" }}
        next={{ title: "Toast", path: "/docs/components/toast" }}
      />
    </>
  );
}
