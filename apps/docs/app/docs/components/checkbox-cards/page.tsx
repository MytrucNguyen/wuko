import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  CheckboxCards,
  CheckboxCardsItem,
} from "@/registry/default/ui/checkbox-cards";

export const metadata = {
  title: "Checkbox Cards | Wuko",
};

const USAGE_SAMPLE = `import {
  CheckboxCards,
  CheckboxCardsItem,
} from "@/components/ui/checkbox-cards";

export function Example() {
  return (
    <CheckboxCards aria-label="Add-ons" className="w-full max-w-md">
      <CheckboxCardsItem defaultChecked>
        <span className="font-medium text-wuko-heading">Backups</span>
        <span>Daily snapshots, kept 30 days.</span>
      </CheckboxCardsItem>
      <CheckboxCardsItem>
        <span className="font-medium text-wuko-heading">Analytics</span>
        <span>Traffic and usage reports.</span>
      </CheckboxCardsItem>
    </CheckboxCards>
  );
}`;

const PROPS_ROWS = [
  {
    name: "CheckboxCardsItem checked / onCheckedChange",
    type: "boolean / (checked) => void",
    default: "—",
    description: (
      <>
        Controlled state of one card.
      </>
    ),
  },
  {
    name: "CheckboxCardsItem defaultChecked",
    type: "boolean",
    default: "false",
    description: (
      <>
        Initial state when uncontrolled.
      </>
    ),
  },
  {
    name: "CheckboxCardsItem disabled",
    type: "boolean",
    default: "false",
    description: (
      <>
        Disables the card.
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

export default function CheckboxCardsPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Checkbox Cards
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          Checkboxes where each option is a whole card. Use it when options
          need a title and a line of description, and any number can be
          picked.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="checkbox-cards" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <CheckboxCards aria-label="Add-ons" className="w-full max-w-md">
          <CheckboxCardsItem defaultChecked>
            <span className="font-medium text-wuko-heading">Backups</span>
            <span>Daily snapshots, kept 30 days.</span>
          </CheckboxCardsItem>
          <CheckboxCardsItem>
            <span className="font-medium text-wuko-heading">Analytics</span>
            <span>Traffic and usage reports.</span>
          </CheckboxCardsItem>
        </CheckboxCards>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        <code>CheckboxCardsItem</code> takes every Radix Checkbox prop.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          Each card is a real checkbox; its content is its accessible name.
          Space toggles it.
        </li>
        <li>
          The wrapper is a <code>group</code>. Name it with{" "}
          <code>aria-label</code>.
        </li>
      </ul>

      <Pager
        prev={{ title: "Checkbox", path: "/docs/components/checkbox" }}
        next={{ title: "Code Block", path: "/docs/components/code-block" }}
      />
    </>
  );
}
