import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/default/ui/input-group";

export const metadata = {
  title: "Input Group | Wuko",
};

const USAGE_SAMPLE = `import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

export function Example() {
  return (
    <InputGroup className="max-w-xs">
      <InputGroupAddon id="site-prefix">https://</InputGroupAddon>
      <InputGroupInput
        aria-label="Site address"
        aria-describedby="site-prefix"
        placeholder="example.com"
      />
    </InputGroup>
  );
}`;

const PROPS_ROWS = [
  {
    name: "InputGroupInput",
    type: "InputHTMLAttributes",
    default: "—",
    description: (
      <>
        A bare input that fills the group.
      </>
    ),
  },
  {
    name: "InputGroupAddon",
    type: "HTMLAttributes",
    default: "—",
    description: (
      <>
        Static text or an icon before or after the input.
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

export default function InputGroupPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Input Group
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Joins an input with text or icons on either side: a URL prefix, a
          currency, a unit.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="input-group" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <InputGroup className="max-w-xs">
          <InputGroupAddon id="site-prefix">https://</InputGroupAddon>
          <InputGroupInput
            aria-label="Site address"
            aria-describedby="site-prefix"
            placeholder="example.com"
          />
        </InputGroup>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Every part forwards the native attributes of the element it renders.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The addon is not read with the field unless you link it: give it an{" "}
          <code>id</code> and reference it from the input with{" "}
          <code>aria-describedby</code>.
        </li>
        <li>
          The group shows the focus ring and the invalid border for the input
          inside it.
        </li>
      </ul>

      <Pager
        prev={{ title: "Input", path: "/docs/components/input" }}
        next={{ title: "Input OTP", path: "/docs/components/input-otp" }}
      />
    </>
  );
}
