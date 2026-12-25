import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { Slider } from "@/registry/default/ui/slider";

export const metadata = {
  title: "Slider | Wuko",
};

const USAGE_SAMPLE = `import { Slider } from "@/components/ui/slider";

export function Example() {
  return (
    <div className="w-full max-w-xs space-y-6">
      <Slider defaultValue={[40]} thumbLabels={["Volume"]} />
      <Slider
        defaultValue={[20, 70]}
        thumbLabels={["Minimum price", "Maximum price"]}
      />
    </div>
  );
}`;

const PROPS_ROWS = [
  {
    name: "value / defaultValue",
    type: "number[]",
    default: "—",
    description: (
      <>
        One number for a single thumb, two for a range.
      </>
    ),
  },
  {
    name: "onValueChange",
    type: "(value: number[]) => void",
    default: "—",
    description: (
      <>
        Called while dragging.
      </>
    ),
  },
  {
    name: "min / max / step",
    type: "number",
    default: "0 / 100 / 1",
    description: (
      <>
        Range and increment.
      </>
    ),
  },
  {
    name: "thumbLabels",
    type: "string[]",
    default: "—",
    description: (
      <>
        Accessible name for each thumb, in order.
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

export default function SliderPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Slider
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Pick a number, or a range, by dragging along a track.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="slider" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <div className="w-full max-w-xs space-y-6">
          <Slider defaultValue={[40]} thumbLabels={["Volume"]} />
          <Slider
            defaultValue={[20, 70]}
            thumbLabels={["Minimum price", "Maximum price"]}
          />
        </div>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Also forwards Radix Slider root props.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Each thumb is a <code>slider</code> with its value announced. Arrow
          keys change it by one step, Page Up and Page Down by ten, Home and
          End to the limits.
        </li>
        <li>
          Every thumb needs a name: pass <code>thumbLabels</code>. Show the
          current value as text too, since the track alone gives no number.
        </li>
      </ul>

      <Pager
        prev={{ title: "Skeleton", path: "/docs/components/skeleton" }}
        next={{ title: "Spinner", path: "/docs/components/spinner" }}
      />
    </>
  );
}
