import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";

import { ComboboxExample } from "./combobox-example";

export const metadata = {
  title: "Combobox | Wuko",
};

const USAGE_SAMPLE = `"use client";

import { useState } from "react";

import { Combobox } from "@/components/ui/combobox";

const FRAMEWORKS = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

export function Example() {
  const [value, setValue] = useState("");
  return (
    <Combobox
      aria-label="Framework"
      options={FRAMEWORKS}
      value={value}
      onValueChange={setValue}
      placeholder="Select a framework"
    />
  );
}`;

const PROPS_ROWS = [
  {
    name: "options",
    type: "{ value, label, disabled? }[]",
    default: "—",
    description: (
      <>
        Required. The list to choose from.
      </>
    ),
  },
  {
    name: "value",
    type: "string",
    default: "—",
    description: (
      <>
        The selected option value.
      </>
    ),
  },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    default: "—",
    description: (
      <>
        Called with the new value, or an empty string when cleared.
      </>
    ),
  },
  {
    name: "placeholder",
    type: "string",
    default: "\"Select...\"",
    description: (
      <>
        Trigger text when nothing is selected.
      </>
    ),
  },
  {
    name: "searchPlaceholder",
    type: "string",
    default: "\"Search...\"",
    description: (
      <>
        Placeholder for the filter input.
      </>
    ),
  },
  {
    name: "emptyText",
    type: "string",
    default: "\"No results.\"",
    description: (
      <>
        Shown when the filter matches nothing.
      </>
    ),
  },
  {
    name: "clearable",
    type: "boolean",
    default: "true",
    description: (
      <>
        Selecting the current value again clears it.
      </>
    ),
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description: (
      <>
        Disables the trigger.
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

export default function ComboboxPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Combobox
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A searchable select. Use it instead of Select when the list is long
          enough that people would rather type than scroll.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="combobox" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <ComboboxExample />
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        Other props (<code>id</code>, <code>aria-invalid</code>,{" "}
        <code>aria-describedby</code>, <code>className</code>) land on the
        trigger button, so it works inside a <code>FieldControl</code>.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The trigger has <code>{"role=\"combobox\""}</code> and{" "}
          <code>aria-expanded</code>. Give it a name with{" "}
          <code>aria-label</code> or a <code>FieldLabel</code>.
        </li>
        <li>
          Typing filters the list; arrow keys move the highlight; Enter
          selects; Escape closes and returns focus to the trigger.
        </li>
      </ul>

      <Pager
        prev={{ title: "Collapsible", path: "/docs/components/collapsible" }}
        next={{ title: "Command", path: "/docs/components/command" }}
      />
    </>
  );
}
