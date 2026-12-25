import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";

import { DatePickerExample } from "./date-picker-example";

export const metadata = {
  title: "Date Picker | Wuko",
};

const USAGE_SAMPLE = `"use client";

import { useState } from "react";

import { DatePicker } from "@/components/ui/date-picker";

export function Example() {
  const [date, setDate] = useState<Date | undefined>();
  return (
    <DatePicker aria-label="Start date" value={date} onValueChange={setDate} />
  );
}`;

const PROPS_ROWS = [
  {
    name: "value",
    type: "Date",
    default: "—",
    description: (
      <>
        The selected date.
      </>
    ),
  },
  {
    name: "onValueChange",
    type: "(date: Date | undefined) => void",
    default: "—",
    description: (
      <>
        Called when a day is picked or cleared.
      </>
    ),
  },
  {
    name: "placeholder",
    type: "string",
    default: "\"Pick a date\"",
    description: (
      <>
        Trigger text when nothing is selected.
      </>
    ),
  },
  {
    name: "formatDate",
    type: "(date: Date) => string",
    default: "locale format",
    description: (
      <>
        How the selected date is shown.
      </>
    ),
  },
  {
    name: "min / max",
    type: "Date",
    default: "—",
    description: (
      <>
        Earliest and latest selectable days.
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

export default function DatePickerPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Date Picker
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A single-date field: a trigger that opens a Calendar in a Popover.
          For a range or an always-visible grid, use Calendar directly.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="date-picker" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <DatePickerExample />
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
          Give the trigger a name with <code>aria-label</code> or a{" "}
          <code>FieldLabel</code>.
        </li>
        <li>
          Focus moves into the calendar on open and returns to the trigger on
          close. Escape closes without changing the value.
        </li>
      </ul>

      <Pager
        prev={{ title: "Data Table", path: "/docs/components/data-table" }}
        next={{ title: "Date Range Picker", path: "/docs/components/date-range-picker" }}
      />
    </>
  );
}
