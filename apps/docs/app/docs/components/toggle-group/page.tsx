import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group";

export const metadata = {
  title: "Toggle Group | Wuko",
};

const USAGE_SAMPLE = `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function Example() {
  return (
    <ToggleGroup type="single" defaultValue="month" aria-label="Period">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  );
}`;

const PROPS_ROWS = [
  {
    name: "type",
    type: "\"single\" | \"multiple\"",
    default: "—",
    description: (
      <>
        Required. One pressed item, or any number.
      </>
    ),
  },
  {
    name: "value / defaultValue",
    type: "string | string[]",
    default: "—",
    description: (
      <>
        Controlled or initial pressed item(s).
      </>
    ),
  },
  {
    name: "onValueChange",
    type: "(value) => void",
    default: "—",
    description: (
      <>
        Called when the pressed items change.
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

export default function ToggleGroupPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Toggle Group
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A segmented control: a row of buttons where one, or several, are
          pressed.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="toggle-group" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <ToggleGroup type="single" defaultValue="month" aria-label="Period">
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Both parts take their Radix ToggleGroup props.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          One Tab stop; arrow keys move between items. Name the group with{" "}
          <code>aria-label</code>.
        </li>
        <li>
          Icon-only items need their own <code>aria-label</code>.
        </li>
        <li>
          With <code>{"type=\"single\""}</code> an item can be un-pressed,
          leaving none. If one must always be chosen, ignore empty values in{" "}
          <code>onValueChange</code> or use RadioGroup.
        </li>
      </ul>

      <Pager
        prev={{ title: "Toggle", path: "/docs/components/toggle" }}
        next={{ title: "Tooltip", path: "/docs/components/tooltip" }}
      />
    </>
  );
}
