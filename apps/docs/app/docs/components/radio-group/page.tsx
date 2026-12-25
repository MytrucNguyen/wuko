import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Label } from "@/registry/default/ui/field";
import { RadioGroup, RadioGroupItem } from "@/registry/default/ui/radio-group";

export const metadata = {
  title: "Radio Group | Wuko",
};

const USAGE_SAMPLE = `import { Label } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function Example() {
  return (
    <RadioGroup defaultValue="monthly" aria-label="Billing period">
      <div className="flex items-center gap-2.5">
        <RadioGroupItem value="monthly" id="billing-monthly" />
        <Label htmlFor="billing-monthly">Monthly</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <RadioGroupItem value="yearly" id="billing-yearly" />
        <Label htmlFor="billing-yearly">Yearly</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <RadioGroupItem value="lifetime" id="billing-lifetime" disabled />
        <Label htmlFor="billing-lifetime">Lifetime</Label>
      </div>
    </RadioGroup>
  );
}`;

const PROPS_ROWS = [
  {
    name: "value / defaultValue",
    type: "string",
    default: "—",
    description: (
      <>
        Controlled or initial selection.
      </>
    ),
  },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    default: "—",
    description: (
      <>
        Called when the selection changes.
      </>
    ),
  },
  {
    name: "orientation",
    type: "\"vertical\" | \"horizontal\"",
    default: "\"vertical\"",
    description: (
      <>
        Layout and arrow-key direction.
      </>
    ),
  },
  {
    name: "name",
    type: "string",
    default: "—",
    description: (
      <>
        Field name when submitted in a form.
      </>
    ),
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description: (
      <>
        On the group or on a single item.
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

export default function RadioGroupPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Radio Group
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A set of options where exactly one can be chosen. Use it instead of
          Select when there are few options and seeing them all at once helps.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="radio-group" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <RadioGroup defaultValue="monthly" aria-label="Billing period">
          <div className="flex items-center gap-2.5">
            <RadioGroupItem value="monthly" id="billing-monthly" />
            <Label htmlFor="billing-monthly">Monthly</Label>
          </div>
          <div className="flex items-center gap-2.5">
            <RadioGroupItem value="yearly" id="billing-yearly" />
            <Label htmlFor="billing-yearly">Yearly</Label>
          </div>
          <div className="flex items-center gap-2.5">
            <RadioGroupItem value="lifetime" id="billing-lifetime" disabled />
            <Label htmlFor="billing-lifetime">Lifetime</Label>
          </div>
        </RadioGroup>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Both parts forward their Radix RadioGroup props.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Name the group with <code>aria-label</code> or{" "}
          <code>aria-labelledby</code>.
        </li>
        <li>
          Tab moves into the group once; arrow keys move between options and
          select as they go.
        </li>
        <li>
          Pair each item with a <code>Label</code> through matching{" "}
          <code>id</code> and <code>htmlFor</code>.
        </li>
      </ul>

      <Pager
        prev={{ title: "Radio Cards", path: "/docs/components/radio-cards" }}
        next={{ title: "Resizable", path: "/docs/components/resizable" }}
      />
    </>
  );
}
