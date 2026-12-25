import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import { RadioCards, RadioCardsItem } from "@/registry/default/ui/radio-cards";

export const metadata = {
  title: "Radio Cards | Wuko",
};

const USAGE_SAMPLE = `import { RadioCards, RadioCardsItem } from "@/components/ui/radio-cards";

export function Example() {
  return (
    <RadioCards
      defaultValue="team"
      aria-label="Plan"
      className="w-full max-w-md"
    >
      <RadioCardsItem value="solo">
        <span className="font-medium text-wuko-heading">Solo</span>
        <span>One seat, free.</span>
      </RadioCardsItem>
      <RadioCardsItem value="team">
        <span className="font-medium text-wuko-heading">Team</span>
        <span>Up to ten seats.</span>
      </RadioCardsItem>
    </RadioCards>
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
    name: "name",
    type: "string",
    default: "—",
    description: (
      <>
        Field name when submitted in a form.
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

export default function RadioCardsPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Radio Cards
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A radio group where each option is a whole card. Use it when options
          need a title and a line of description, and exactly one can be
          picked.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="radio-cards" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <RadioCards
          defaultValue="team"
          aria-label="Plan"
          className="w-full max-w-md"
        >
          <RadioCardsItem value="solo">
            <span className="font-medium text-wuko-heading">Solo</span>
            <span>One seat, free.</span>
          </RadioCardsItem>
          <RadioCardsItem value="team">
            <span className="font-medium text-wuko-heading">Team</span>
            <span>Up to ten seats.</span>
          </RadioCardsItem>
        </RadioCards>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Both parts take their Radix RadioGroup props.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Same behaviour as RadioGroup: one Tab stop, arrow keys move and
          select.
        </li>
        <li>
          Name the group with <code>aria-label</code>; each card&apos;s
          content is its accessible name.
        </li>
      </ul>

      <Pager
        prev={{ title: "Progress", path: "/docs/components/progress" }}
        next={{ title: "Radio Group", path: "/docs/components/radio-group" }}
      />
    </>
  );
}
