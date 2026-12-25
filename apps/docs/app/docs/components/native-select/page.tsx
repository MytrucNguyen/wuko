import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { NativeSelect } from "@/registry/default/ui/native-select";

export const metadata = {
  title: "Native Select | Wuko",
};

const USAGE_SAMPLE = `import { NativeSelect } from "@/components/ui/native-select";

export function Example() {
  return (
    <NativeSelect
      aria-label="Country"
      defaultValue="us"
      className="max-w-xs"
    >
      <option value="us">United States</option>
      <option value="ca">Canada</option>
      <option value="mx">Mexico</option>
    </NativeSelect>
  );
}`;

const PROPS_ROWS = [
  {
    name: "value / onChange",
    type: "string / ChangeEventHandler",
    default: "—",
    description: (
      <>
        Controlled value.
      </>
    ),
  },
  {
    name: "defaultValue",
    type: "string",
    default: "—",
    description: (
      <>
        Initial value when uncontrolled.
      </>
    ),
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description: (
      <>
        Disables the control.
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

export default function NativeSelectPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Native Select
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A styled native select. Prefer it on phones and in plain forms: it
          uses the platform picker and submits with no extra wiring.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="native-select" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <NativeSelect
          aria-label="Country"
          defaultValue="us"
          className="max-w-xs"
        >
          <option value="us">United States</option>
          <option value="ca">Canada</option>
          <option value="mx">Mexico</option>
        </NativeSelect>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Forwards native <code>select</code> attributes. <code>className</code>{" "}
        lands on the wrapper.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          It is the browser&apos;s own control, with the platform&apos;s
          keyboard and screen-reader behaviour.
        </li>
        <li>
          Name it with a label or <code>aria-label</code>.
        </li>
      </ul>

      <Pager
        prev={{ title: "Modal", path: "/docs/components/modal" }}
        next={{ title: "Navbar", path: "/docs/components/navbar" }}
      />
    </>
  );
}
