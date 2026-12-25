import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Button } from "@/registry/default/ui/button";
import { ButtonGroup } from "@/registry/default/ui/button-group";

export const metadata = {
  title: "Button Group | Wuko",
};

const USAGE_SAMPLE = `import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export function Example() {
  return (
    <ButtonGroup aria-label="Text alignment">
      <Button variant="outline">Left</Button>
      <Button variant="outline">Center</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  );
}`;

const PROPS_ROWS = [
  {
    name: "orientation",
    type: "\"horizontal\" | \"vertical\"",
    default: "\"horizontal\"",
    description: (
      <>
        Direction the buttons are joined in.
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

export default function ButtonGroupPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Button Group
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Joins adjacent buttons into one control: a split button, a pager, a
          small toolbar cluster.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="button-group" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <ButtonGroup aria-label="Text alignment">
          <Button variant="outline">Left</Button>
          <Button variant="outline">Center</Button>
          <Button variant="outline">Right</Button>
        </ButtonGroup>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Also forwards native <code>div</code> attributes.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Renders <code>{"role=\"group\""}</code>. Name it with{" "}
          <code>aria-label</code>.
        </li>
        <li>
          It only joins buttons visually. For a choose-one control use
          ToggleGroup, which manages the pressed state.
        </li>
      </ul>

      <Pager
        prev={{ title: "Button", path: "/docs/components/button" }}
        next={{ title: "Calendar", path: "/docs/components/calendar" }}
      />
    </>
  );
}
